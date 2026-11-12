"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FAQS, TRENDING_IDS, type FaqLink } from "@/content/faq";
import { answer } from "@/lib/faq-engine";
import { WHATSAPP_COMMUNITY_URL } from "@/lib/site";
import { ChatIcon, SendIcon, SparkleIcon } from "./icons";

type Message = {
  id: number;
  role: "user" | "bot";
  text: string;
  textHi?: string;
  link?: FaqLink;
};

const GREETING: Message = {
  id: 0,
  role: "bot",
  text: "Radhe Radhe. Ask me about darshan timings, how to reach Vrindavan, sewa, festivals or donations.",
  textHi: "राधे राधे। दर्शन समय, वृंदावन पहुँचने, सेवा, उत्सव या दान के बारे में पूछें।",
};

const FALLBACK = {
  text: "I don't have an answer for that yet. Try one of the trending questions, or message the foundation on WhatsApp and we'll reply personally.",
  textHi: "इसका उत्तर अभी मेरे पास नहीं है। ऊपर दिए प्रश्नों में से चुनें, या फ़ाउंडेशन को WhatsApp पर संदेश भेजें, हम स्वयं उत्तर देंगे।",
};

const trending = TRENDING_IDS.map((id) => FAQS.find((f) => f.id === id)).filter(
  (f): f is NonNullable<typeof f> => Boolean(f),
);

export function FaqBot() {
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [nextId, setNextId] = useState(1);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages]);

  function ask(question: string) {
    const trimmed = question.trim();
    if (!trimmed) return;

    const match = answer(trimmed, FAQS);
    const reply: Message = match
      ? {
          id: nextId + 1,
          role: "bot",
          text: match.faq.a,
          textHi: match.faq.aHi,
          link: match.faq.link,
        }
      : { id: nextId + 1, role: "bot", ...FALLBACK };

    setMessages((prev) => [...prev, { id: nextId, role: "user", text: trimmed }, reply]);
    setNextId((n) => n + 2);
    setInput("");
  }

  return (
    <div className="overflow-hidden rounded-card border border-border bg-cream-50 shadow-lift">
      <div className="flex items-center gap-3 border-b border-cream-300 bg-forest-800 px-5 py-4 text-cream-50">
        <span className="flex size-9 items-center justify-center rounded-full bg-marigold-400 text-forest-900">
          <SparkleIcon className="size-5" />
        </span>
        <div className="leading-tight">
          <p className="font-display font-semibold">Sewa Sahayak</p>
          <p className="text-xs text-cream-300">Answers from the foundation&rsquo;s own notes</p>
        </div>
      </div>

      <div className="border-b border-cream-300 px-5 py-4">
        <p className="text-xs font-semibold tracking-[0.18em] text-marigold-600 uppercase">
          Trending queries
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {trending.map((faq) => (
            <button
              key={faq.id}
              type="button"
              onClick={() => ask(faq.q)}
              className="rounded-full border border-forest-200 bg-forest-50 px-3.5 py-1.5 text-sm font-medium text-forest-800 transition hover:border-forest-400 hover:bg-forest-100"
            >
              {faq.q}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        className="max-h-[26rem] space-y-4 overflow-y-auto px-5 py-5"
      >
        {messages.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="flex justify-end">
              <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-forest-700 px-4 py-2.5 text-cream-50">
                {m.text}
              </p>
            </div>
          ) : (
            <div key={m.id} className="flex items-start gap-3">
              <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-marigold-100 text-marigold-700">
                <ChatIcon className="size-4" />
              </span>
              <div className="max-w-[85%] space-y-2 rounded-2xl rounded-tl-sm border border-cream-300 bg-cream-100 px-4 py-3">
                <p className="text-ink-900">{m.text}</p>
                {m.textHi && <p className="text-[0.95rem] text-ink-500">{m.textHi}</p>}
                {m.link && (
                  <Link
                    href={m.link.href}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-peacock-600 underline-offset-4 hover:underline"
                  >
                    {m.link.label} →
                  </Link>
                )}
                {!m.link && m.text === FALLBACK.text && WHATSAPP_COMMUNITY_URL && (
                  <a
                    href={WHATSAPP_COMMUNITY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-peacock-600 underline-offset-4 hover:underline"
                  >
                    Message on WhatsApp →
                  </a>
                )}
              </div>
            </div>
          ),
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex items-center gap-2 border-t border-cream-300 bg-cream-100 px-4 py-3"
      >
        <label htmlFor="faq-input" className="sr-only">
          Ask a question
        </label>
        <input
          id="faq-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask in English or Hindi…"
          autoComplete="off"
          className="h-11 flex-1 rounded-full border border-cream-300 bg-cream-50 px-4 text-ink-900 placeholder:text-ink-300 focus:border-forest-400 focus:ring-2 focus:ring-forest-200 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-marigold-400 text-ink-900 shadow-soft transition hover:bg-marigold-500"
        >
          <SendIcon className="size-5" />
        </button>
      </form>
    </div>
  );
}
