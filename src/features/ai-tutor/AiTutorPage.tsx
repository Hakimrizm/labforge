/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Code2, 
  Trash2, 
  Cpu, 
  Terminal, 
  Paperclip,
  Check,
  Copy,
  Info,
  ArrowRight
} from 'lucide-react';
import { AIMessage } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { StorageService } from '../../services/storage.service';

interface AiTutorPageProps {
  initialCodeSnippet?: string;
  initialContextTitle?: string;
}

export const AiTutorPage: React.FC<AiTutorPageProps> = ({
  initialCodeSnippet = '',
  initialContextTitle = '',
}) => {
  const [messages, setMessages] = useState<AIMessage[]>(() => {
    const saved = StorageService.getAIConversations();
    return saved[0]?.messages || [
      {
        id: 'msg-init',
        role: 'assistant',
        content: `### Welcome to the LabForge AI Tutor!

I'm your dedicated programming mentor, powered by server-side **Google Gemini 3.8 Flash**.
I am configured with strict pedagogical rules:
- I break down algorithms step-by-step
- I offer progressive hints to foster your reasoning instead of spoiling the answer
- I explain syntax and runtime errors line-by-line

Feel free to paste code, ask about asynchronous event loops, or request a debugging clue!`,
        timestamp: new Date().toISOString(),
      },
    ];
  });

  const [input, setInput] = useState<string>('');
  const [contextCode, setContextCode] = useState<string>(initialCodeSnippet);
  const [contextTitle, setContextTitle] = useState<string>(initialContextTitle);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [showCodeDrawer, setShowCodeDrawer] = useState<boolean>(!!initialCodeSnippet);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isGenerating]);

  const suggestedPrompts = [
    "Explain this JavaScript concept.",
    "Why does my function return undefined?",
    "Give me a hint without revealing the solution.",
    "Explain the difference between map() and forEach().",
    "Help me debug this code.",
    "Give me a harder algorithm challenge.",
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isGenerating) return;

    const userMessage: AIMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toISOString(),
      contextSnippet: contextCode ? contextCode : undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsGenerating(true);
    StorageService.setHasUsedAiTutor();

    try {
      const response = await fetch('/api/ai-tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          contextSnippet: contextCode || undefined,
          challengeTitle: contextTitle || undefined,
          level: 'Intermediate',
        }),
      });

      const data = await response.json();

      const assistantMessage: AIMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: data.reply || "I've analyzed your question. Let's inspect the invariants together.",
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => {
        const updated = [...prev, assistantMessage];
        StorageService.saveAIConversations([
          {
            id: 'conv-active',
            title: query.slice(0, 30),
            createdAt: new Date().toISOString(),
            messages: updated,
          },
        ]);
        return updated;
      });

    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-err-${Date.now()}`,
          role: 'assistant',
          content: `**Connection Error**: Failed to reach AI Tutor backend. (${err?.message || 'Server error'}). Please ensure the dev server is active.`,
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleClearHistory = () => {
    setMessages([
      {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: "Conversation history cleared. Ready for your next programming question!",
        timestamp: new Date().toISOString(),
      },
    ]);
    StorageService.saveAIConversations([]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4.5rem)] bg-[#080D1A] overflow-hidden mt-2">
      
      {/* Top AI Status Banner (Framer Glass Strip) */}
      <div className="h-14 border-b border-white/5 bg-[#080D1A]/90 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white tracking-tight">LabForge Context-Aware AI Tutor</span>
              <Badge variant="purple" size="sm">Gemini 3.8 Flash</Badge>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowCodeDrawer(!showCodeDrawer)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-colors cursor-pointer ${
              showCodeDrawer || contextCode
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{contextCode ? 'Context Attached' : 'Attach Code Context'}</span>
          </button>

          <button
            onClick={handleClearHistory}
            className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-white/5 transition-colors cursor-pointer"
            title="Clear Chat History"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Code Context Attachment Drawer (Collapsible) */}
      {showCodeDrawer && (
        <div className="p-4 bg-[#0D1425]/90 border-b border-white/5 text-xs space-y-2 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="font-mono text-cyan-400 font-semibold flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" /> Attached Code Context (Sent with Prompt)
            </span>
            {contextCode && (
              <button
                onClick={() => setContextCode('')}
                className="text-[11px] text-slate-400 hover:text-rose-400 cursor-pointer"
              >
                Clear Context
              </button>
            )}
          </div>
          <textarea
            value={contextCode}
            onChange={(e) => setContextCode(e.target.value)}
            placeholder="Paste code or error stack trace to give the AI Tutor direct context..."
            rows={3}
            className="w-full bg-[#080D1A] border border-white/10 rounded-xl p-3 font-mono text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400 resize-none shadow-inner"
          />
        </div>
      )}

      {/* Messages Conversation Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3.5 max-w-4xl ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
            >
              {/* Avatar Icon */}
              <div className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center ${
                isUser ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-sm' : 'bg-purple-500/20 text-purple-400 border border-purple-500/40 shadow-sm'
              }`}>
                {isUser ? <span className="text-xs font-bold font-mono">YOU</span> : <Bot className="w-5 h-5" />}
              </div>

              {/* Message Bubble */}
              <div className={`rounded-3xl p-5 text-xs sm:text-sm leading-relaxed ${
                isUser
                  ? 'bg-cyan-950/40 border border-cyan-500/40 text-slate-100 shadow-xl'
                  : 'framer-glass-card text-slate-200 shadow-2xl'
              }`}>
                {msg.contextSnippet && (
                  <div className="mb-3 p-3 rounded-2xl bg-[#080D1A] border border-white/5 font-mono text-[11px] text-cyan-300 overflow-x-auto max-h-36 shadow-inner">
                    <span className="text-slate-500 block mb-1 font-sans">// Attached snippet:</span>
                    {msg.contextSnippet}
                  </div>
                )}
                
                {/* Text / Markdown Render */}
                <div className="whitespace-pre-wrap space-y-2 font-sans leading-relaxed">
                  {msg.content}
                </div>

                <div className="mt-2 text-[10px] text-slate-500 font-mono text-right">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          );
        })}

        {isGenerating && (
          <div className="flex items-center gap-3.5 max-w-xl">
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
              <Bot className="w-5 h-5 animate-spin" />
            </div>
            <div className="framer-glass-card rounded-2xl p-4 flex items-center gap-2 text-xs text-purple-300 font-mono">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
              <span>Gemini 3.8 Flash is formulating pedagogical guidance...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompt Chips (Framer Glass Pills) */}
      <div className="px-4 sm:px-6 py-2.5 bg-[#0D1425]/60 border-t border-white/5 overflow-x-auto flex items-center gap-2">
        <span className="text-[10px] font-mono text-slate-500 uppercase shrink-0 font-semibold">Prompts:</span>
        {suggestedPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(p)}
            className="whitespace-nowrap px-3 py-1 rounded-full framer-glass-pill text-[11px] text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-all cursor-pointer"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input Composer Bar */}
      <div className="p-4 sm:p-5 bg-[#080D1A] border-t border-white/5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="max-w-4xl mx-auto flex items-center gap-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about JavaScript mechanics, request a hint, or paste an error..."
            disabled={isGenerating}
            className="flex-1 bg-[#111A2E]/80 border border-white/10 rounded-2xl px-5 py-3 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400 disabled:opacity-50 shadow-inner"
          />
          <button
            type="submit"
            disabled={!input.trim() || isGenerating}
            className="px-5 py-3 rounded-2xl font-bold text-xs bg-white text-slate-950 hover:bg-slate-100 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>Send</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

    </div>
  );
};
