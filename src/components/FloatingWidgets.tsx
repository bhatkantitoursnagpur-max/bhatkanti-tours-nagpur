import { useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, Send, Sparkles, X, ExternalLink, CheckCircle2 } from 'lucide-react';
import { buildWhatsappUrl } from '../data/catalog';
import type { ChatMessage } from '../types/travel';

const WELCOME_MSG: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Namaste! Welcome to Bhatkanti Tours Nagpur. How can I help you plan your next holiday?\n\n(You can chat with me in English, हिंदी, or मराठी!)',
  quickReplies: ['Pachmarhi', 'Himachal Pradesh', 'Kashmir', 'Konkan', 'Show All 16 Packages'],
};

const LANG_LABELS: Record<'en' | 'hi' | 'mr', string> = {
  en: 'English',
  hi: 'हिंदी',
  mr: 'मराठी',
};

function renderFormattedText(text: string) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
    return (
      <p key={i} className={i > 0 ? 'mt-1.5' : ''}>
        {parts.map((part, idx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={idx} className="font-semibold text-navy-900">{part.slice(2, -2)}</strong>;
          }
          if (part.startsWith('*') && part.endsWith('*')) {
            return <em key={idx} className="italic text-sky-700">{part.slice(1, -1)}</em>;
          }
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code key={idx} className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-navy-900">
                {part.slice(1, -1)}
              </code>
            );
          }
          return <span key={idx}>{part}</span>;
        })}
      </p>
    );
  });
}

export function FloatingWidgets() {
  const [chatOpen, setChatOpen] = useState(false);
  const [language, setLanguage] = useState<'en' | 'hi' | 'mr'>('en');
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MSG]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatState, setChatState] = useState<Record<string, unknown>>({ step: 'start' });
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chatOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, chatOpen, loading]);

  const sendMessage = async (textToSend?: string) => {
    const clean = (textToSend ?? input).trim();
    if (!clean || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: clean,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          language,
          state: chatState,
          history: nextHistory.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (data.language && ['en', 'hi', 'mr'].includes(data.language)) {
        setLanguage(data.language);
      }
      if (data.state) {
        setChatState(data.state);
      }
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'Please contact us on WhatsApp +91 9021463880 for instant help.',
        quickReplies: data.quickReplies || [],
        whatsappUrl: data.whatsappUrl,
        referenceNumber: data.referenceNumber,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: 'Connection issue. Please message us directly on WhatsApp +91 9021463880!',
          whatsappUrl: buildWhatsappUrl(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Chatbot Window */}
      {chatOpen && (
        <div
          className="w-[calc(100vw-2.5rem)] sm:w-[390px] max-h-[78vh] flex flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden animate-fade-up"
          role="dialog"
          aria-label="Bhatkanti Travel Assistant"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-sky-700 px-4 py-3.5 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-white shadow-sm">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold leading-tight">
                  Bhatkanti Travel Assistant
                </h3>
                <p className="text-[11px] text-sky-200 flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-gold-400" />
                  EN / हिंदी / मराठी Travel Planner
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              className="rounded-lg p-1.5 text-sky-200 hover:bg-white/10 hover:text-white transition-colors"
              aria-label="Close Chatbot"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-3 py-2 text-xs">
            <span className="font-medium text-slate-500">Language:</span>
            <div className="flex gap-1.5">
              {(['en', 'hi', 'mr'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLanguage(code)}
                  className={`rounded-full px-2.5 py-0.5 font-semibold transition-colors cursor-pointer ${
                    language === code
                      ? 'bg-navy-900 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-sky-400'
                  }`}
                >
                  {LANG_LABELS[code]}
                </button>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50/70 min-h-[280px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed shadow-xs ${
                    msg.role === 'user'
                      ? 'bg-navy-900 text-white rounded-br-sm'
                      : 'bg-white text-slate-700 border border-slate-200/80 rounded-bl-sm'
                  }`}
                >
                  {msg.role === 'user' ? msg.content : renderFormattedText(msg.content)}

                  {msg.referenceNumber && (
                    <div className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 border border-emerald-200">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      Ref: {msg.referenceNumber}
                    </div>
                  )}

                  {msg.whatsappUrl && (
                    <a
                      href={msg.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Continue on WhatsApp
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                {msg.role === 'assistant' && msg.quickReplies && msg.quickReplies.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5 max-w-[95%]">
                    {msg.quickReplies.map((qr) => (
                      <button
                        key={qr}
                        type="button"
                        onClick={() => sendMessage(qr)}
                        className="rounded-full border border-sky-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-sky-700 hover:bg-sky-50 hover:border-sky-400 transition-colors cursor-pointer"
                      >
                        {qr}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-500">
                  Typing response...
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                language === 'mr'
                  ? 'तुमचा प्रश्न किंवा तारीख लिहा...'
                  : language === 'hi'
                    ? 'अपना सवाल या तारीख लिखें...'
                    : 'Ask about packages or plan a trip...'
              }
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white hover:bg-orange-600 disabled:opacity-50 transition-colors cursor-pointer"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Buttons */}
      <div className="flex items-center gap-3">
        <a
          href={buildWhatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Bhatkanti Tours Nagpur"
          className="group flex h-13 items-center gap-2 rounded-full bg-emerald-500 px-4 text-white shadow-lg shadow-emerald-600/30 hover:bg-emerald-600 hover:-translate-y-0.5 transition-all"
        >
          <MessageCircle className="h-6 w-6 fill-white/10" />
          <span className="hidden sm:inline text-sm font-bold">WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label="Open Bhatkanti Travel Assistant Chatbot"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-navy-900 via-sky-600 to-orange-500 text-white shadow-xl shadow-navy-900/30 hover:scale-105 transition-transform cursor-pointer ring-2 ring-white"
        >
          {chatOpen ? <X className="h-6 w-6" /> : <Bot className="h-7 w-7" />}
        </button>
      </div>
    </div>
  );
}
