/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * LABFORGE Isolated Execution Microservice
 * Production containerized runner with v8 isolate sandbox and timeout kills.
 */

import http from 'http';
import vm from 'vm';

const PORT = process.env.PORT || 5000;

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/execute') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const { sourceCode, testCases, timeoutMs = 2000 } = JSON.parse(body);

        if (!sourceCode || !Array.isArray(testCases)) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Missing sourceCode or testCases' }));
          return;
        }

        // Create restricted sandbox context
        const sandbox = {
          console: { log: () => {}, error: () => {}, warn: () => {} },
          performance: { now: () => Date.now() },
        };
        const context = vm.createContext(sandbox);

        // Compile script with timeout
        const script = new vm.Script(sourceCode);
        script.runInContext(context, { timeout: timeoutMs });

        const results = testCases.map((tc: any) => {
          const startTime = Date.now();
          let passed = false;
          let actual = null;
          let error = null;

          try {
            const runnerScript = new vm.Script(`
              (() => {
                const fn = typeof ${extractFn(sourceCode)} === 'function' ? ${extractFn(sourceCode)} : null;
                if (!fn) throw new Error("Callable function not found");
                return JSON.stringify(fn(...${tc.input}));
              })()
            `);
            actual = runnerScript.runInContext(context, { timeout: 1000 });
            passed = actual === tc.expectedOutput;
          } catch (e: any) {
            error = e.message;
          }

          return {
            testCaseId: tc.id,
            name: tc.name,
            passed,
            actualOutput: actual,
            expectedOutput: tc.expectedOutput,
            executionTimeMs: Date.now() - startTime,
            errorMessage: error,
          };
        });

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          status: results.every((r: any) => r.passed) ? 'accepted' : 'wrong_answer',
          results,
        }));

      } catch (err: any) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: err.message }));
      }
    });
  } else {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', service: 'labforge-isolated-runner' }));
  }
});

function extractFn(code: string) {
  const match = code.match(/function\s+([a-zA-Z0-9_$]+)\s*\(/) || 
                code.match(/(?:const|let|var)\s+([a-zA-Z0-9_$]+)\s*=\s*(?:function|\([^)]*\)\s*=>)/);
  return match ? match[1] : '';
}

server.listen(PORT, () => {
  console.log(`[LabForge Runner] Isolated container runner listening on :${PORT}`);
});
