"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { detectUserAmazonRegion } from "@/lib/amazon";

const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/curtainyardage-chat";

const STORAGE_VISITOR_KEY = "cy_chat_visitor_v1";
const STORAGE_SESSION_KEY = "cy_chat_session_v1";
const STORAGE_MESSAGES_KEY = "cy_chat_messages_v1";

interface ChatProductCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  amazonUrl: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  recommendedProducts?: ChatProductCard[];
  suggestedOptions?: string[];
  createdAt: string;
}

const INITIAL_QUICK_OPTIONS = [
  "72\" wide rod × 96\" tall curtains, 54\" fabric, 2x fullness",
  "How much extra yardage for a 12\" pattern repeat?",
  "Compare unlined vs. blackout lined cost",
  "Best heavy-duty curtain rod for 108\" wide window",
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEnabled, setIsEnabled] = useState(true);
  const [showTeaser, setShowTeaser] = useState(true);
  const [visitorId, setVisitorId] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [welcomeMsg, setWelcomeMsg] = useState(
    'Hi! 👋 I am the CurtainYardage.com AI Drapery Estimator (fast mini model). Share your rod width, curtain length, fabric width (e.g., 54"), and desired fullness—I will calculate your exact yardage and compare unlined vs. blackout lined costs.'
  );

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem(STORAGE_VISITOR_KEY);
      if (!vid) {
        vid =
          "cy-" +
          Math.random().toString(36).slice(2, 10) +
          "-" +
          Date.now().toString(36);
        localStorage.setItem(STORAGE_VISITOR_KEY, vid);
      }
      setVisitorId(vid);

      const savedSession = localStorage.getItem(STORAGE_SESSION_KEY);
      if (savedSession) setSessionId(savedSession);

      const savedMessages = localStorage.getItem(STORAGE_MESSAGES_KEY);
      if (savedMessages) {
        const parsed = JSON.parse(savedMessages);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT, { method: "GET" })
      .then((r) => r.json())
      .then((data) => {
        if (typeof data?.is_enabled === "boolean") setIsEnabled(data.is_enabled);
        if (typeof data?.welcome_message === "string" && data.welcome_message) {
          setWelcomeMsg(data.welcome_message);
        }
      })
      .catch(() => {});

    const onOpenEvent = () => {
      setIsOpen(true);
      setShowTeaser(false);
    };
    window.addEventListener("cy:open-chat", onOpenEvent);
    return () => window.removeEventListener("cy:open-chat", onOpenEvent);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    }
  }, [messages, isOpen, isLoading]);

  const persistMessages = (nextMessages: ChatMessage[], nextSessionId?: string | null) => {
    setMessages(nextMessages);
    try {
      localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(nextMessages.slice(-24)));
      if (nextSessionId) localStorage.setItem(STORAGE_SESSION_KEY, nextSessionId);
    } catch {
      // ignore
    }
  };

  const trackClick = (p: ChatProductCard) => {
    fetch(CHAT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "track_click",
        session_id: sessionId,
        visitor_id: visitorId,
        product_id: p.id,
        product_title: p.title,
        category: "amazon",
        target_url: p.amazonUrl,
        page_url: typeof window !== "undefined" ? window.location.pathname : "/",
      }),
    }).catch(() => {});
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: "u-" + Date.now(),
      role: "user",
      content: trimmed,
      createdAt: new Date().toISOString(),
    };
    const nextHistory = [...messages, userMsg];
    persistMessages(nextHistory);
    setInput("");
    setIsLoading(true);

    try {
      const region = detectUserAmazonRegion();
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "chat",
          session_id: sessionId,
          visitor_id: visitorId,
          page_url: typeof window !== "undefined" ? window.location.pathname : "/",
          region,
          message: trimmed,
          history: nextHistory.slice(-10).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = await res.json();
      const sid = data?.session_id || sessionId;
      if (sid && sid !== sessionId) setSessionId(sid);

      const botMsg: ChatMessage = {
        id: "a-" + Date.now(),
        role: "assistant",
        content:
          data?.reply ||
          "Sorry, I could not process that right now. Please try again!",
        recommendedProducts: Array.isArray(data?.recommended_products)
          ? data.recommended_products
          : [],
        suggestedOptions: Array.isArray(data?.suggested_options)
          ? data.suggested_options
          : [],
        createdAt: new Date().toISOString(),
      };
      persistMessages([...nextHistory, botMsg], sid);
    } catch {
      const errMsg: ChatMessage = {
        id: "e-" + Date.now(),
        role: "assistant",
        content:
          "Connection hiccup—please try sending your window measurements again in a moment.",
        createdAt: new Date().toISOString(),
      };
      persistMessages([...nextHistory, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  if (!isEnabled) return null;

  return (
    <div className="fixed bottom-20 right-4 z-50 md:bottom-5 md:right-5">
      {!isOpen && showTeaser && (
        <div className="mb-3 max-w-[260px] rounded-2xl border border-[#e4ddd1] bg-white p-3.5 shadow-xl">
          <div className="flex items-start justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setIsOpen(true);
                setShowTeaser(false);
              }}
              className="text-left cursor-pointer"
            >
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-cysage">
                Drapery AI Assistant
              </p>
              <p className="mt-0.5 text-xs font-medium text-cyink leading-snug">
                Need help calculating yardage or pattern repeat? Ask me!
              </p>
            </button>
            <button
              type="button"
              onClick={() => setShowTeaser(false)}
              aria-label="Dismiss chat prompt"
              className="text-stone-400 hover:text-stone-700 text-xs px-1 cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {!isOpen ? (
        <button
          type="button"
          onClick={() => {
            setIsOpen(true);
            setShowTeaser(false);
          }}
          aria-label="Open Drapery Yardage AI Chat"
          className="flex h-14 items-center gap-2.5 rounded-full bg-cysage px-5 text-sm font-bold text-white shadow-2xl transition hover:bg-cysagedeep cursor-pointer"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h8m-8 4h5m-9 6l1.5-3.5A8.5 8.5 0 1120.5 12 8.5 8.5 0 014 20z" />
          </svg>
          <span>Yardage Chat</span>
        </button>
      ) : (
        <div className="flex h-[520px] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-[#e4ddd1] bg-white shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-cyink px-4 py-3.5 text-white">
            <div>
              <p className="font-display text-sm font-extrabold">
                CurtainYardage AI Estimator
              </p>
              <p className="text-[11px] text-white/70">
                US Drapery &amp; Sewing Assistant · Online
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1.5 text-white/75 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-cycream/60 p-4 text-sm">
            <div className="rounded-2xl rounded-tl-sm border border-[#e4ddd1] bg-white p-3.5 text-xs text-cyink leading-relaxed shadow-2xs">
              {welcomeMsg}
            </div>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {INITIAL_QUICK_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => sendMessage(opt)}
                    className="rounded-xl border border-cysage/30 bg-white px-2.5 py-1.5 text-left text-[11px] font-semibold text-cysage hover:bg-cysagesoft transition cursor-pointer"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "rounded-tr-sm bg-cysage text-white"
                      : "rounded-tl-sm border border-[#e4ddd1] bg-white text-cyink shadow-2xs"
                  }`}
                >
                  {m.content}
                </div>

                {m.recommendedProducts && m.recommendedProducts.length > 0 && (
                  <div className="mt-2 w-[90%] space-y-2">
                    {m.recommendedProducts.map((p) => (
                      <a
                        key={p.id}
                        href={p.amazonUrl}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        onClick={() => trackClick(p)}
                        className="block rounded-xl border border-cygold/60 bg-white p-2.5 shadow-2xs transition hover:border-cygold"
                      >
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-cyterra">
                          {p.badge}
                        </span>
                        <p className="text-xs font-bold text-cyink leading-snug">{p.title}</p>
                        <span className="mt-1 inline-block text-[11px] font-extrabold text-cysage">
                          View on Amazon →
                        </span>
                      </a>
                    ))}
                  </div>
                )}

                {m.suggestedOptions && m.suggestedOptions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.suggestedOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="rounded-lg border border-stone-200 bg-white px-2 py-1 text-[11px] font-medium text-stone-700 hover:border-cysage hover:text-cysage cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="inline-flex items-center gap-1.5 rounded-2xl border border-[#e4ddd1] bg-white px-3.5 py-2 text-xs text-stone-500">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cysage" />
                <span>Calculating your yardage...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-[#e4ddd1] bg-white p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about rod width, pattern repeat, lining..."
              className="flex-1 rounded-xl border border-stone-200 bg-cycream/50 px-3 py-2 text-xs text-cyink outline-none focus:border-cysage"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="rounded-xl bg-cysage px-3.5 py-2 text-xs font-bold text-white transition hover:bg-cysagedeep disabled:opacity-40 cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
