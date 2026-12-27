import { useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, Send, X } from 'lucide-react';
import { askPortfolioChat } from '../lib/api';

const welcomeMessage = {
  role: 'assistant',
  content: "Hi! I'm Dibyanshu's portfolio assistant. Ask me about his projects, skills, experience, or how to get in touch.",
};

const suggestions = ['What projects has he built?', 'What is his tech stack?', 'Is he open to opportunities?'];

function getChatErrorMessage(requestError) {
  const status = requestError.response?.status;
  const code = requestError.code;
  if (requestError.response?.data?.message) return requestError.response.data.message;
  if (code === 'ERR_NETWORK' || code === 'ECONNREFUSED') {
    return 'The portfolio API is offline. Start the app from the project root with “npm run dev”, then retry your question.';
  }
  if (code === 'ECONNABORTED' || code === 'ETIMEDOUT') {
    return 'The assistant took too long to respond. Your question is saved here—please retry.';
  }
  if (status === 429) return 'The assistant is busy right now. Please wait a moment and retry.';
  return 'I could not reach the assistant. Your question is saved here—please retry.';
}

function renderInlineFormatting(text, keyPrefix = 'inline') {
  const tokens = /(\*\*([\s\S]+?)\*\*|__([\s\S]+?)__|<u>([\s\S]+?)<\/u>)/gi;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = tokens.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    const key = `${keyPrefix}-${match.index}`;
    if (match[4] !== undefined) {
      parts.push(<u key={key}>{renderInlineFormatting(match[4], key)}</u>);
    } else {
      parts.push(<strong key={key}>{renderInlineFormatting(match[2] ?? match[3], key)}</strong>);
    }
    lastIndex = tokens.lastIndex;
  }

  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

function formatAssistantAnswer(answer) {
  const lines = answer.split('\n').map((line) => line.trim()).filter(Boolean);
  const blocks = [];
  let index = 0;

  while (index < lines.length) {
    if (lines[index].includes('|') && index + 1 < lines.length && /^\s*\|?\s*:?-{3,}/.test(lines[index + 1])) {
      const header = lines[index].split('|').map((cell) => cell.trim()).filter(Boolean);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].includes('|')) {
        rows.push(lines[index].split('|').map((cell) => cell.trim()).filter(Boolean));
        index += 1;
      }
      blocks.push(
        <div key={`table-${index}`} className="my-2 max-w-full overflow-x-auto">
          <table className="min-w-full border-collapse text-left text-xs">
            <thead><tr>{header.map((cell, cellIndex) => <th key={cellIndex} className="border border-[var(--border-control)] bg-[var(--bg-primary)] px-2.5 py-2">{renderInlineFormatting(cell, `head-${cellIndex}`)}</th>)}</tr></thead>
            <tbody>{rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex} className="border border-[var(--border-subtle)] px-2.5 py-2">{renderInlineFormatting(cell, `cell-${rowIndex}-${cellIndex}`)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
      continue;
    }

    const paragraph = [];
    while (index < lines.length && !lines[index].includes('|')) {
      paragraph.push(lines[index].replace(/^#{1,6}\s+/, '').replace(/^[-*]\s+/, '• '));
      index += 1;
    }
    if (paragraph.length) {
      blocks.push(<p key={`text-${index}`} className="my-1">{renderInlineFormatting(paragraph.join(' '), `text-${index}`)}</p>);
    } else {
      index += 1;
    }
  }

  return blocks;
}

export function PortfolioChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([welcomeMessage]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [retryMessages, setRetryMessages] = useState(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
      inputRef.current?.focus();
    }
  }, [messages, open, busy]);

  async function sendMessage(raw = input) {
    const content = raw.trim();
    if (!content || busy) return;
    const nextMessages = [...messages.slice(1), { role: 'user', content }].slice(-12);
    setMessages((current) => [...current, { role: 'user', content }]);
    setInput('');
    setError('');
    setRetryMessages(null);
    setBusy(true);
    try {
      const result = await askPortfolioChat(nextMessages);
      setMessages((current) => [...current, { role: 'assistant', content: result.answer }]);
      setRetryMessages(null);
    } catch (requestError) {
      setError(getChatErrorMessage(requestError));
      setRetryMessages(nextMessages);
    } finally {
      setBusy(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  async function retryLastQuestion() {
    if (!retryMessages || busy) return;
    setError('');
    setBusy(true);
    try {
      const result = await askPortfolioChat(retryMessages);
      setMessages((current) => [...current, { role: 'assistant', content: result.answer }]);
      setRetryMessages(null);
    } catch (requestError) {
      setError(getChatErrorMessage(requestError));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[80] sm:bottom-7 sm:right-7">
      {open && (
        <section
          aria-label="Ask Dibyanshu's portfolio assistant"
          className="portfolio-chat-panel mb-3 flex h-[min(39rem,calc(100dvh-7rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden border border-[var(--border-control)] bg-[var(--bg-elevated)] shadow-2xl"
        >
          <header className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center border border-[var(--border-control)] bg-[var(--bg-primary)] text-[var(--accent)]"><Bot size={19} /></span>
              <div>
                <p className="font-display text-sm font-semibold">Portfolio assistant</p>
                <p className="font-mono-tech text-[0.62rem] tracking-[0.12em] text-[var(--text-secondary)]">ASK ABOUT DIBYANSHU</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="grid size-9 place-items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><X size={18} /></button>
          </header>

          <div ref={scrollRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {messages.map((message, index) => (
              <div key={`${index}-${message.role}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[88%] border px-3 py-2.5 text-sm leading-relaxed ${message.role === 'user' ? 'whitespace-pre-wrap border-[var(--accent-fill)] bg-[var(--accent-fill)] text-[var(--accent-ink)]' : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]'}`}>
                  {message.role === 'assistant' ? formatAssistantAnswer(message.content) : message.content}
                </div>
              </div>
            ))}
            {busy && <p className="w-fit border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-sm text-[var(--text-secondary)]">Thinking…</p>}
            {error && (
              <div role="alert" className="border border-[var(--danger)] bg-[var(--danger-bg)] px-3 py-2 text-xs text-[var(--danger)]">
                <p className="m-0">{error}</p>
                {retryMessages && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={retryLastQuestion}
                    className="mt-2 border border-[var(--danger)] px-2.5 py-1.5 font-mono-tech text-[0.65rem] tracking-wide uppercase transition hover:bg-[var(--danger)] hover:text-white disabled:opacity-50"
                  >
                    Retry question
                  </button>
                )}
              </div>
            )}
          </div>

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 px-4 pb-3">
              {suggestions.map((suggestion) => <button key={suggestion} type="button" onClick={() => sendMessage(suggestion)} disabled={busy} className="border border-[var(--border-control)] px-2.5 py-1.5 text-left text-[0.68rem] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] disabled:opacity-50">{suggestion}</button>)}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex items-end gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3">
            <label className="sr-only" htmlFor="portfolio-chat-input">Your question</label>
            <textarea
              ref={inputRef}
              id="portfolio-chat-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); handleSubmit(event); } }}
              maxLength={2000}
              rows={1}
              placeholder="Ask a question…"
              className="min-h-11 max-h-28 flex-1 resize-y border border-[var(--border-control)] bg-[var(--bg-elevated)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)]"
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send message" className="grid size-11 shrink-0 place-items-center bg-[var(--accent-fill)] text-[var(--accent-ink)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"><Send size={17} /></button>
          </form>
          <p className="bg-[var(--bg-primary)] px-3 pb-2 text-center font-mono-tech text-[0.57rem] tracking-wide text-[var(--text-secondary)]">AI answers are based on the information on this portfolio.</p>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? 'Close portfolio chat' : 'Ask about Dibyanshu'}
        className="ml-auto flex h-14 items-center gap-2 border border-[var(--text-primary)] bg-[var(--accent-fill)] px-4 font-mono-tech text-xs font-semibold tracking-[0.1em] text-[var(--accent-ink)] shadow-lg transition-transform hover:-translate-y-0.5"
      >
        {open ? <X size={19} /> : <MessageCircle size={19} />}
        <span>{open ? 'CLOSE' : 'ASK ME'}</span>
      </button>
    </div>
  );
}
