import { useState } from 'react';
import { Terminal, Play, RotateCcw } from 'lucide-react';
import { PROFILE } from '../lib/portfolioData';

const COMMAND_RESPONSES = {
  whoami: [
    'name     : Dibyanshu Chauhan',
    'role     : Full-Stack JavaScript Developer',
    'degree   : MCA @ IMS Unison University (2025–2027) | CGPA: 8.33/10',
    'location : Rishikesh, Uttarakhand, India',
  ],
  stack: [
    'frontend : React 19, Redux Toolkit, Tailwind CSS, Framer Motion, Chart.js',
    'backend  : Node.js, Express 5, REST APIs, JWT (HTTP-only), Bcrypt, Zod',
    'database : MongoDB, Mongoose, MySQL',
    'ai_layer : LangChain Agents, Mistral AI, Google Gemini, Tavily, Gmail API',
  ],
  'ai-agent': [
    '[AGENT GRAPH] Query -> LangChain Router',
    '  ├── Primary LLM   : Mistral AI (open-mistral-7b)',
    '  ├── Fallback LLM  : Google Gemini (rate-limit failover)',
    '  ├── Tool 01       : Tavily Live Web Search',
    '  └── Tool 02       : Gmail API OAuth 2.0 (Markdown -> HTML Card)',
  ],
  projects: [
    '01. AI-Powered Web Search & Email Assistant [MERN + LangChain]',
    '    repo : github.com/DibyanshuChauhan/Perplexity',
    '02. ExpenseX — Personal Finance & Budget Tracker [MERN + Chart.js]',
    '    repo : github.com/DibyanshuChauhan/ExpenseX',
  ],
  contact: [
    `email    : ${PROFILE.email}`,
    'github   : github.com/DibyanshuChauhan',
    'linkedin : linkedin.com/in/dibyanshu-chauhan',
  ],
  help: [
    'Available commands: whoami, stack, ai-agent, projects, contact, clear',
  ],
};

const QUICK_COMMANDS = ['whoami', 'stack', 'ai-agent', 'projects', 'contact'];

export function HeroTerminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      cmd: 'architect --inspect',
      lines: COMMAND_RESPONSES.stack,
    },
    {
      cmd: 'ai-agent --flow',
      lines: COMMAND_RESPONSES['ai-agent'],
    },
  ]);

  const executeCommand = (rawCommand) => {
    const cmd = rawCommand.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    const output = COMMAND_RESPONSES[cmd] ?? [
      `Command "${cmd}" not recognized. Type "help" or select a module below.`,
    ];

    setHistory((prev) => [...prev.slice(-3), { cmd, lines: output }]);
    setInput('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    executeCommand(input);
  };

  return (
    <div
      className="architect-border border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
      aria-label="Interactive developer architecture terminal"
    >
      {/* Top architectural bar */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <Terminal className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <span className="font-mono-tech text-xs tracking-[0.14em] text-[var(--text-primary)] uppercase">
            ARCHITECT_CONSOLE // v2.0
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono-tech hidden items-center gap-1.5 text-[11px] text-[var(--text-secondary)] sm:inline-flex">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-fill)]" />
            MERN + AI READY
          </span>
          <button
            type="button"
            onClick={() =>
              setHistory([
                { cmd: 'architect --inspect', lines: COMMAND_RESPONSES.stack },
                { cmd: 'ai-agent --flow', lines: COMMAND_RESPONSES['ai-agent'] },
              ])
            }
            aria-label="Reset terminal output"
            className="inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Quick command selector row */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-[var(--border-subtle)] px-4 py-2.5">
        <span className="font-mono-tech mr-1 text-[11px] text-[var(--text-secondary)] uppercase">
          Modules:
        </span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="font-mono-tech min-h-8 cursor-pointer border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            ${cmd}
          </button>
        ))}
      </div>

      {/* Console output window */}
      <div
        className="font-mono-tech max-h-[270px] min-h-[230px] space-y-4 overflow-y-auto overscroll-contain px-4 py-4 text-xs leading-relaxed"
        aria-live="polite"
      >
        {history.length === 0 ? (
          <p className="m-0 text-[var(--text-secondary)]">
            Console cleared. Select a module above or type <span className="text-[var(--accent)]">help</span>.
          </p>
        ) : (
          history.map((entry, idx) => (
            <div key={`${entry.cmd}-${idx}`} className="space-y-1.5">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <span>&gt;</span>
                <span>{entry.cmd}</span>
              </div>
              <div className="space-y-0.5 border-l border-[var(--border-subtle)] pl-3 text-[var(--text-primary)]">
                {entry.lines.map((line, lIdx) => (
                  <div key={lIdx} className="break-words text-[var(--text-secondary)]">
                    <span className="text-[var(--text-primary)]">{line}</span>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Interactive prompt input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5"
      >
        <label htmlFor="hero-terminal-input" className="font-mono-tech text-xs text-[var(--accent)]">
          dibyanshu:~$
        </label>
        <input
          id="hero-terminal-input"
          name="command"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type 'help', 'whoami', 'ai-agent'..."
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          className="font-mono-tech min-h-9 flex-1 border-0 bg-transparent px-1 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Run terminal command"
          className="font-mono-tech inline-flex min-h-9 cursor-pointer items-center gap-1.5 border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-[11px] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <Play className="h-3 w-3" aria-hidden="true" />
          <span>Run</span>
        </button>
      </form>
    </div>
  );
}
