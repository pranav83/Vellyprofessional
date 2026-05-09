"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { X, Send, Bot, User, Loader2, CalendarCheck, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface BookingPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
}

const BOOKING_PREFIX = "BOOKING_READY:";

const WELCOME: Message = {
  role: "assistant",
  content:
    "Hi! I'm the Velly Pro assistant. I can answer questions about our accounting services, pricing, and UK tax topics — or help you book a free consultation. How can I help you today?",
};

function parseBookingPayload(content: string): BookingPayload | null {
  const idx = content.indexOf(BOOKING_PREFIX);
  if (idx === -1) return null;
  try {
    return JSON.parse(content.slice(idx + BOOKING_PREFIX.length).trim());
  } catch {
    return null;
  }
}

function BookingConfirmCard({
  booking,
  onConfirm,
  onEdit,
  sending,
}: {
  booking: BookingPayload;
  onConfirm: () => void;
  onEdit: () => void;
  sending: boolean;
}) {
  return (
    <div className="bg-white border border-[#2d1b6b]/20 rounded-2xl p-4 shadow-sm text-sm">
      <p className="font-bold text-[#2d1b6b] mb-3 flex items-center gap-2">
        <CalendarCheck className="w-4 h-4 text-[#d91e8c]" />
        Review your booking details
      </p>
      <div className="space-y-1.5 text-gray-700 mb-4">
        {[
          ["Name", booking.name],
          ["Email", booking.email],
          ["Phone", booking.phone],
          ["Service", booking.service],
          ["Date", booking.preferredDate],
          ["Time", booking.preferredTime],
        ].map(([label, value]) => (
          <div key={label} className="flex gap-2">
            <span className="text-gray-400 w-14 shrink-0">{label}:</span>
            <span className="font-medium">{value}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <button
          onClick={onConfirm}
          disabled={sending}
          className="flex-1 bg-linear-to-r from-[#d91e8c] to-[#2d1b6b] text-white text-sm font-bold py-2 rounded-xl hover:opacity-90 transition disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <CalendarCheck className="w-4 h-4" />}
          {sending ? "Sending…" : "Confirm Booking"}
        </button>
        <button
          onClick={onEdit}
          disabled={sending}
          className="px-3 py-2 text-sm text-gray-500 border border-gray-200 rounded-xl hover:bg-gray-50 transition disabled:opacity-60"
        >
          Edit
        </button>
      </div>
    </div>
  );
}

export function ChatBot({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [pendingBooking, setPendingBooking] = useState<BookingPayload | null>(null);
  const [bookingSending, setBookingSending] = useState(false);
  const [bookingDone, setBookingDone] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, pendingBooking]);

  const handleSend = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { role: "user", content: text };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    // Placeholder for streaming assistant reply
    const assistantMsg: Message = { role: "assistant", content: "" };
    setMessages((prev) => [...prev, assistantMsg]);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
        signal: controller.signal,
      });

      if (!res.ok) {
        const body = await res.text().catch(() => "");
        console.error("[chat] API error", res.status, body);
        throw new Error(`API ${res.status}: ${body}`);
      }

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let fullContent = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6).trim();
          if (data === "[DONE]") break;
          try {
            const parsed = JSON.parse(data);
            const delta = parsed.choices?.[0]?.delta?.content;
            if (delta) {
              fullContent += delta;
              setMessages((prev) => {
                const next = [...prev];
                next[next.length - 1] = { role: "assistant", content: fullContent };
                return next;
              });
            }
          } catch {
            // non-JSON SSE lines are fine to skip
          }
        }
      }

      // Check if model wants to confirm a booking
      const booking = parseBookingPayload(fullContent);
      if (booking) {
        setPendingBooking(booking);
        // Remove the raw JSON from the visible message
        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = {
            role: "assistant",
            content: "I've collected all the details. Please review your booking below:",
          };
          return next;
        });
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") return;
      const detail = err instanceof Error ? err.message : String(err);
      console.error("[chat] client error:", detail);
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = {
          role: "assistant",
          content: `Error: ${detail}. Please try again or contact admin@vellypro.co.uk.`,
        };
        return next;
      });
    } finally {
      setLoading(false);
    }
  }, [input, loading, messages]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const confirmBooking = async () => {
    if (!pendingBooking) return;
    setBookingSending(true);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pendingBooking),
      });
      if (!res.ok) throw new Error("booking failed");
      setBookingDone(true);
      setPendingBooking(null);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Your consultation request has been sent! You'll receive a confirmation email with a calendar invite. Our team will be in touch within 1 business day to confirm the time. Is there anything else I can help you with?",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "There was a problem sending your booking. Please email us directly at admin@vellypro.co.uk or call 07886105783.",
        },
      ]);
      setPendingBooking(null);
    } finally {
      setBookingSending(false);
    }
  };

  const editBooking = () => {
    setPendingBooking(null);
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: "No problem! What would you like to change? Just let me know and I'll update the details.",
      },
    ]);
  };

  if (!open) return null;

  return (
    <div
      className={cn(
        "fixed bottom-24 right-4 z-9999 w-90 max-w-[calc(100vw-2rem)]",
        "bg-white rounded-3xl shadow-2xl shadow-black/20 flex flex-col overflow-hidden",
        "border border-[#2d1b6b]/10"
      )}
      style={{ height: "min(580px, calc(100vh - 120px))" }}
      role="dialog"
      aria-label="Velly Pro AI Assistant"
      aria-modal="true"
    >
      {/* Header */}
      <div className="bg-linear-to-r from-[#d91e8c] via-[#7b2fbe] to-[#2d1b6b] px-4 py-3 flex items-center gap-3 shrink-0">
        <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
          <Bot className="w-5 h-5 text-white" aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-bold text-sm leading-tight">Velly Pro Assistant</p>
          <p className="text-white/70 text-xs">Ask me anything — or book a consultation</p>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition text-white"
          aria-label="Close chat"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 scroll-smooth">
        {messages.map((msg, i) => (
          <div key={i} className={cn("flex gap-2", msg.role === "user" ? "flex-row-reverse" : "flex-row")}>
            <div
              className={cn(
                "w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5",
                msg.role === "user"
                  ? "bg-[#2d1b6b] text-white"
                  : "bg-linear-to-br from-[#d91e8c] to-[#2d1b6b] text-white"
              )}
            >
              {msg.role === "user" ? (
                <User className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Bot className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </div>
            <div
              className={cn(
                "max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
                msg.role === "user"
                  ? "bg-[#2d1b6b] text-white rounded-tr-sm"
                  : "bg-gray-100 text-gray-800 rounded-tl-sm"
              )}
            >
              {msg.content || (
                <span className="flex gap-1 items-center text-gray-400">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
                </span>
              )}
            </div>
          </div>
        ))}

        {/* Pending booking confirmation card */}
        {pendingBooking && (
          <BookingConfirmCard
            booking={pendingBooking}
            onConfirm={confirmBooking}
            onEdit={editBooking}
            sending={bookingSending}
          />
        )}

        <div ref={bottomRef} />
      </div>

      {/* Scroll hint */}
      <div className="flex justify-center pb-1 shrink-0">
        <ChevronDown className="w-4 h-4 text-gray-300" aria-hidden="true" />
      </div>

      {/* Input */}
      <div className="px-3 pb-3 shrink-0 border-t border-gray-100 pt-2">
        <div className="flex items-center gap-2 bg-gray-50 rounded-2xl px-3 py-2 border border-gray-200 focus-within:border-[#2d1b6b]/40 transition">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your question…"
            disabled={loading || bookingSending}
            className="flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400 disabled:opacity-50"
            aria-label="Chat message"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || loading || bookingSending}
            className="w-8 h-8 rounded-xl bg-linear-to-br from-[#d91e8c] to-[#2d1b6b] flex items-center justify-center text-white disabled:opacity-40 hover:opacity-90 transition shrink-0"
            aria-label="Send message"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
        <p className="text-center text-[10px] text-gray-400 mt-1.5">
          AI assistant · Free consultation available
        </p>
      </div>
    </div>
  );
}
