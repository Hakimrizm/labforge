/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * LABFORGE Isolated Code Runner Service
 * Implements ICodeRunner with Sandboxed Web Worker Isolation, Timeout Watchdogs,
 * Real Test Case Evaluation, and Deep Equality Output Verification.
 */

import { TestCase, TestResult, SubmissionStatus } from '../types';

export interface CodeRunnerExecutionResponse {
  status: SubmissionStatus;
  score: number;
  passedTests: number;
  totalTests: number;
  runtimeMs: number;
  testResults: TestResult[];
  logs: string[];
  executionEngine: 'sandboxed-worker' | 'isolated-microservice' | 'server-adapter';
}

export interface ICodeRunner {
  runTests(sourceCode: string, testCases: TestCase[]): Promise<CodeRunnerExecutionResponse>;
}

/**
 * Worker script executed inside an isolated Web Worker thread.
 * Has no window, no document, no localStorage, no cookies, and no access to process.env.
 */
const WORKER_SANDBOX_CODE = `
self.onmessage = function(e) {
  const { sourceCode, testCases } = e.data;
  const capturedLogs = [];

  // Capture console.log within worker sandbox
  const customConsole = {
    log: (...args) => {
      capturedLogs.push(args.map(a => {
        try {
          return typeof a === 'object' ? JSON.stringify(a) : String(a);
        } catch (_) {
          return String(a);
        }
      }).join(' '));
    },
    error: (...args) => {
      capturedLogs.push('[ERROR] ' + args.join(' '));
    },
    warn: (...args) => {
      capturedLogs.push('[WARN] ' + args.join(' '));
    }
  };

  const results = [];
  let allPassed = true;

  try {
    // Encapsulate user code in a function body with scoped sandbox
    const sandboxScope = "with (sandbox) {\\n" + sourceCode + "\\n; return typeof " + extractFunctionName(sourceCode) + " === 'function' ? " + extractFunctionName(sourceCode) + " : null; }";
    
    // Create execution context
    const fn = new Function('sandbox', 'console', sandboxScope);
    const targetFunction = fn({}, customConsole);

    if (!targetFunction) {
      throw new Error("Could not find a callable function definition in submitted code.");
    }

    for (const tc of testCases) {
      const startTime = performance.now();
      let passed = false;
      let actualOutput = undefined;
      let errorMessage = undefined;

      try {
        // Parse arguments array from testCase.input (e.g. "[3, 7]")
        let args = [];
        try {
          args = JSON.parse(tc.input);
          if (!Array.isArray(args)) {
            args = [args];
          }
        } catch (_) {
          args = [tc.input];
        }

        const rawOutput = targetFunction(...args);
        actualOutput = JSON.stringify(rawOutput);

        // Normalize comparison for JSON strings, booleans, and numbers
        const cleanActual = normalize(actualOutput);
        const cleanExpected = normalize(tc.expectedOutput);

        passed = cleanActual === cleanExpected;
        if (!passed) {
          allPassed = false;
        }
      } catch (runErr) {
        allPassed = false;
        errorMessage = runErr instanceof Error ? runErr.message : String(runErr);
      }

      const elapsed = Math.round(performance.now() - startTime);

      results.push({
        testCaseId: tc.id,
        name: tc.name,
        passed,
        actualOutput: actualOutput ?? 'undefined',
        expectedOutput: tc.expectedOutput,
        input: tc.input,
        executionTimeMs: elapsed,
        errorMessage,
        isHidden: tc.isHidden
      });
    }

    self.postMessage({
      success: true,
      results,
      allPassed,
      logs: capturedLogs
    });

  } catch (compileErr) {
    self.postMessage({
      success: false,
      error: compileErr instanceof Error ? compileErr.message : String(compileErr),
      logs: capturedLogs
    });
  }
};

function extractFunctionName(code) {
  // Regex to extract primary function name: function myFn( or const myFn =
  const match = code.match(/function\\s+([a-zA-Z0-9_$]+)\\s*\\(/) || 
                code.match(/(?:const|let|var)\\s+([a-zA-Z0-9_$]+)\\s*=\\s*(?:function|\\([^)]*\\)\\s*=>)/);
  return match ? match[1] : '';
}

function normalize(val) {
  if (val === undefined) return 'undefined';
  try {
    return JSON.stringify(JSON.parse(val));
  } catch (_) {
    return String(val).trim();
  }
}
`;

export class SandboxedWorkerCodeRunner implements ICodeRunner {
  private static readonly EXECUTION_TIMEOUT_MS = 2500;

  public async runTests(sourceCode: string, testCases: TestCase[]): Promise<CodeRunnerExecutionResponse> {
    const startTime = performance.now();

    // Defensive check: empty submission
    if (!sourceCode || sourceCode.trim().length === 0) {
      return {
        status: 'wrong_answer',
        score: 0,
        passedTests: 0,
        totalTests: testCases.length,
        runtimeMs: 0,
        testResults: testCases.map(tc => ({
          testCaseId: tc.id,
          name: tc.name,
          passed: false,
          expectedOutput: tc.expectedOutput,
          input: tc.input,
          executionTimeMs: 0,
          errorMessage: 'No source code provided.',
          isHidden: tc.isHidden,
        })),
        logs: [],
        executionEngine: 'sandboxed-worker',
      };
    }

    return new Promise((resolve) => {
      let worker: Worker | null = null;
      let timer: ReturnType<typeof setTimeout> | null = null;

      try {
        const blob = new Blob([WORKER_SANDBOX_CODE], { type: 'application/javascript' });
        const workerUrl = URL.createObjectURL(blob);
        worker = new Worker(workerUrl);

        // Watchdog timer to kill infinite loops (e.g. while(true))
        timer = setTimeout(() => {
          if (worker) {
            worker.terminate();
            URL.revokeObjectURL(workerUrl);
          }
          resolve({
            status: 'time_limit_exceeded',
            score: 0,
            passedTests: 0,
            totalTests: testCases.length,
            runtimeMs: SandboxedWorkerCodeRunner.EXECUTION_TIMEOUT_MS,
            testResults: testCases.map(tc => ({
              testCaseId: tc.id,
              name: tc.name,
              passed: false,
              expectedOutput: tc.expectedOutput,
              input: tc.input,
              executionTimeMs: SandboxedWorkerCodeRunner.EXECUTION_TIMEOUT_MS,
              errorMessage: `Time Limit Exceeded (${SandboxedWorkerCodeRunner.EXECUTION_TIMEOUT_MS}ms). Check for infinite loops or unbounded recursion.`,
              isHidden: tc.isHidden,
            })),
            logs: ['[PROCESS TERMINATED] Execution exceeded safe time boundary of 2500ms.'],
            executionEngine: 'sandboxed-worker',
          });
        }, SandboxedWorkerCodeRunner.EXECUTION_TIMEOUT_MS);

        worker.onmessage = (event) => {
          if (timer) clearTimeout(timer);
          URL.revokeObjectURL(workerUrl);
          if (worker) worker.terminate();

          const totalDuration = Math.round(performance.now() - startTime);
          const data = event.data;

          if (!data.success) {
            resolve({
              status: 'runtime_error',
              score: 0,
              passedTests: 0,
              totalTests: testCases.length,
              runtimeMs: totalDuration,
              testResults: testCases.map(tc => ({
                testCaseId: tc.id,
                name: tc.name,
                passed: false,
                expectedOutput: tc.expectedOutput,
                input: tc.input,
                executionTimeMs: 0,
                errorMessage: data.error,
                isHidden: tc.isHidden,
              })),
              logs: data.logs || [],
              executionEngine: 'sandboxed-worker',
            });
            return;
          }

          const results: TestResult[] = data.results;
          const passedCount = results.filter(r => r.passed).length;
          const score = Math.round((passedCount / testCases.length) * 100);
          const status: SubmissionStatus = passedCount === testCases.length ? 'accepted' : 'wrong_answer';

          resolve({
            status,
            score,
            passedTests: passedCount,
            totalTests: testCases.length,
            runtimeMs: totalDuration,
            testResults: results,
            logs: data.logs || [],
            executionEngine: 'sandboxed-worker',
          });
        };

        worker.onerror = (err) => {
          if (timer) clearTimeout(timer);
          URL.revokeObjectURL(workerUrl);
          if (worker) worker.terminate();

          resolve({
            status: 'runtime_error',
            score: 0,
            passedTests: 0,
            totalTests: testCases.length,
            runtimeMs: Math.round(performance.now() - startTime),
            testResults: testCases.map(tc => ({
              testCaseId: tc.id,
              name: tc.name,
              passed: false,
              expectedOutput: tc.expectedOutput,
              input: tc.input,
              executionTimeMs: 0,
              errorMessage: err.message,
              isHidden: tc.isHidden,
            })),
            logs: [err.message],
            executionEngine: 'sandboxed-worker',
          });
        };

        // Dispatch payload to worker
        worker.postMessage({
          sourceCode,
          testCases,
        });

      } catch (initErr) {
        if (timer) clearTimeout(timer);
        resolve({
          status: 'runtime_error',
          score: 0,
          passedTests: 0,
          totalTests: testCases.length,
          runtimeMs: 0,
          testResults: testCases.map(tc => ({
            testCaseId: tc.id,
            name: tc.name,
            passed: false,
            expectedOutput: tc.expectedOutput,
            input: tc.input,
            executionTimeMs: 0,
            errorMessage: initErr instanceof Error ? initErr.message : String(initErr),
            isHidden: tc.isHidden,
          })),
          logs: [],
          executionEngine: 'sandboxed-worker',
        });
      }
    });
  }
}

export const codeRunner = new SandboxedWorkerCodeRunner();
