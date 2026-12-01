'use client';

import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';

// Address of the Cloudflare Worker in worker/. Override locally with NEXT_PUBLIC_CHAT_API_URL in .env.local.
const CHAT_API_URL = process.env.NEXT_PUBLIC_CHAT_API_URL ?? 'https://portfolio-chat.koxipi.workers.dev/chat';
const CONTACT_EMAIL = 'shenglongcc@gmail.com';

type Message = { role: 'user' | 'assistant'; content: string };

const GREETING: Message = {
  role: 'assistant',
  content: "Hi! I'm Shenglong's AI assistant. Ask me about his experience, projects, or skills.",
};

const SUGGESTIONS = [
  'What has Shenglong built recently?',
  'Tell me about his backend experience',
  'Is he open to new roles?',
  "What's his tech stack?",
];

const LINK_PATTERN = /(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.-]+)/g;

function linkify(text: string): ReactNode[] {
  return text.split(LINK_PATTERN).map((part, index) => {
    if (index % 2 === 0) return <Fragment key={index}>{part}</Fragment>;
    const clean = part.replace(/[.,;:!?。，]+$/, '');
    const trailing = part.slice(clean.length);
    const href = clean.includes('@') && !clean.startsWith('http') ? `mailto:${clean}` : clean;
    return <Fragment key={index}><a href={href} target="_blank" rel="noreferrer">{clean}</a>{trailing}</Fragment>;
  });
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading, open]);

  async function send(text: string) {
    const question = text.trim();
    if (!question || loading) return;

    const history: Message[] = [...messages, { role: 'user', content: question }];
    setMessages(history);
    setInput('');
    setLoading(true);

    let reply: string;
    try {
      const response = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(1) }),
        signal: AbortSignal.timeout(30000),
      });
      const data = (await response.json().catch(() => ({}))) as { reply?: string };
      if (response.ok && data.reply) reply = data.reply;
      else if (response.status === 429) reply = "You're asking a little fast — please wait a minute and try again.";
      else throw new Error(`Chat failed with ${response.status}`);
    } catch {
      reply = `Sorry, I can't answer right now. You can reach Shenglong directly at ${CONTACT_EMAIL}.`;
    }

    setMessages((current) => [...current, { role: 'assistant', content: reply }]);
    setLoading(false);
    inputRef.current?.focus();
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void send(input);
  }

  return (
    <>
      <button
        className={`chat-launcher ${open ? 'chat-launcher--hidden' : ''}`}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Ask an AI assistant about Shenglong"
        aria-expanded={open}
        aria-controls="chat-panel"
      >
        <span className="chat-launcher-dot" aria-hidden="true" />
        Ask AI about me
      </button>

      <section id="chat-panel" className={`chat-panel ${open ? 'chat-panel--open' : ''}`} aria-label="Chat with Shenglong's AI assistant" inert={!open}>
        <header className="chat-header">
          <div>
            <p><span className="chat-launcher-dot" aria-hidden="true" />AI ASSISTANT</p>
            <h2>Ask about Shenglong</h2>
          </div>
          <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
        </header>

        <div className="chat-messages" ref={listRef} aria-live="polite">
          {messages.map((message, index) => (
            <div key={index} className={`chat-bubble chat-bubble--${message.role}`}>
              {message.role === 'assistant' ? linkify(message.content) : message.content}
            </div>
          ))}
          {loading && <div className="chat-bubble chat-bubble--assistant chat-typing" aria-label="Assistant is typing"><i /><i /><i /></div>}
          {messages.length === 1 && !loading && (
            <div className="chat-suggestions">
              {SUGGESTIONS.map((suggestion) => (
                <button key={suggestion} type="button" onClick={() => void send(suggestion)}>{suggestion}</button>
              ))}
            </div>
          )}
        </div>

        <form className="chat-form" onSubmit={onSubmit}>
          <textarea
            ref={inputRef}
            value={input}
            rows={1}
            maxLength={800}
            placeholder="Ask a question…"
            aria-label="Your question"
           
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault();
                void send(input);
              }
            }}
          />
          <button type="submit" disabled={loading || !input.trim()} aria-label="Send">↑</button>
        </form>
        <p className="chat-footnote">AI answers can be imperfect — for anything important, email {CONTACT_EMAIL}.</p>
      </section>
    </>
  );
}
