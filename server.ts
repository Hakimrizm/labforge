/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * LABFORGE Full-Stack Server
 * Express 4 + Vite Middleware + Google GenAI SDK (gemini-3.8-flash)
 */

import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '2mb' }));

// Initialize Google GenAI client with required aistudio-build header
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// --- Health Check ---
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    platform: 'LabForge Interactive Programming Platform',
    geminiConfigured: !!ai,
    timestamp: new Date().toISOString(),
  });
});

// --- Platform Statistics ---
app.get('/api/stats', (req: Request, res: Response) => {
  res.json({
    totalLearners: 12480,
    totalSubmissions: 84920,
    activeChallenges: 42,
    codePassRate: 78.4,
    averageMastery: 72.8,
  });
});

// --- AI Tutor Chat Endpoint ---
app.post('/api/ai-tutor/chat', async (req: Request, res: Response): Promise<void> => {
  try {
    const { message, contextSnippet, challengeTitle, lessonTitle, level = 'Intermediate' } = req.body;

    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message is required and must be a string.' });
      return;
    }

    const pedagogicalSystemPrompt = `
You are the LabForge AI Tutor, an elite programming instructor for a premier university-level programming platform.
Your objective is to foster deep understanding, clean code principles, and independent algorithmic reasoning.

PEDAGOGICAL RULES:
1. Prefer progressive hints, targeted questions, and mental models over dumping full solutions.
2. Only provide the complete solution if the student explicitly requests: "give me the complete solution" or "reveal solution".
3. When analyzing errors, explain the root cause and line-by-line mechanics.
4. Adapt explanations to the student's level: ${level}.
5. Encourage Clean Code: readability, immutability, meaningful identifier naming, single responsibility, and guard clauses.
6. Use clean Markdown formatting with \`\`\`javascript code blocks where relevant.
7. Tone: Encouraging, intellectually rigorous, precise, and supportive.

CONTEXT (if active):
- Current Lesson: ${lessonTitle || 'General Lab'}
- Current Challenge: ${challengeTitle || 'None'}
- Attached User Code Snippet:
${contextSnippet ? `\`\`\`javascript\n${contextSnippet}\n\`\`\`` : 'No code snippet attached'}
`;

    if (!ai) {
      // Graceful educational fallback if GEMINI_API_KEY is not yet attached
      res.json({
        reply: `### LabForge AI Tutor (Pedagogical Assistant)

You asked: *"${message}"*

Here is a targeted breakdown:
- **Core Concept**: In JavaScript, clean code relies on predictable state and strict typing checks. Always verify input arguments at function entry (guard clauses).
- **Guidance & Hint**: If debugging unexpected return values, log the intermediate state or verify whether your loop boundary condition terminates before or after the target index.
- **Clean Code Recommendation**: Prefer \`const\` by default, avoid side-effect mutations on input arguments, and keep functions focused on a single responsibility.

*(Tip: Full server-side Gemini 3.8 Flash intelligence is active when a GEMINI_API_KEY is provided in the Settings > Secrets panel.)*`,
        model: 'educational-fallback',
      });
      return;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: message,
      config: {
        systemInstruction: pedagogicalSystemPrompt,
      },
    });

    const reply = response.text || "I'm analyzing your code. Could you clarify which step you'd like to inspect?";
    res.json({
      reply,
      model: 'gemini-3.8-flash',
    });

  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({
      error: 'AI Tutor encountered an issue communicating with the model.',
      details: error?.message || 'Unknown error',
    });
  }
});

// --- Server-Side Runner Endpoint ---
app.post('/api/runner/execute', (req: Request, res: Response) => {
  const { sourceCode, testCases } = req.body;
  if (!sourceCode || !Array.isArray(testCases)) {
    res.status(400).json({ error: 'sourceCode and testCases are required.' });
    return;
  }

  // Real isolated execution is performed via client web worker sandbox
  // or external microservice runner.
  res.json({
    status: 'received',
    message: 'Execute via sandboxed worker runner or external container runner.',
    testCount: testCases.length,
  });
});

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static('dist'));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.resolve(process.cwd(), 'dist', 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[LabForge] Server listening at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[LabForge] Failed to start server:', err);
});
