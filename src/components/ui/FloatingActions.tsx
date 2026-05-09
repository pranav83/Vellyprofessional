"use client";

import React, { useState, useEffect } from "react";
import { Phone, MessageCircle, X, BotMessageSquare } from "lucide-react";
import { COMPANY } from "@/constants/company";
import { cn } from "@/lib/utils";
import { ChatBot } from "@/components/ui/ChatBot";

export function FloatingActions() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const openChat = () => {
    setChatOpen(true);
    setExpanded(false);
  };

  return (
    <>
      <ChatBot open={chatOpen} onClose={() => setChatOpen(false)} />

      <div
        className={cn(
          "fixed bottom-6 right-4 z-9990 flex flex-col items-end gap-3 transition-all duration-500",
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
        )}
        role="group"
        aria-label="Quick contact actions"
      >
        {/* Expanded action buttons */}
        <div
          className={cn(
            "flex flex-col items-end gap-2 transition-all duration-300",
            expanded ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
          )}
          aria-hidden={!expanded}
        >
          {/* AI Chat button */}
          <button
            onClick={openChat}
            className="flex items-center gap-2.5 bg-white text-[#2d1b6b] border border-[#2d1b6b]/20 shadow-lg shadow-black/10 rounded-2xl px-4 py-3 text-sm font-bold hover:bg-[#f0f6ff] transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#2d1b6b] focus-visible:ring-offset-2 group"
            aria-label="Open AI assistant"
            tabIndex={expanded ? 0 : -1}
          >
            <div className="w-8 h-8 rounded-xl bg-linear-to-br from-[#d91e8c] to-[#2d1b6b] flex items-center justify-center shrink-0">
              <BotMessageSquare className="w-4 h-4 text-white" aria-hidden="true" />
            </div>
            <div className="text-left">
              <div className="text-xs text-gray-500 font-medium leading-none mb-0.5">AI Assistant</div>
              <div className="text-[#2d1b6b] font-black tracking-tight">Ask &amp; Book</div>
            </div>
          </button>

          {/* Call button */}
          <a
            href={`tel:${COMPANY.contact.phone}`}
            className="flex items-center gap-2.5 bg-white text-[#2d1b6b] border border-[#2d1b6b]/20 shadow-lg shadow-black/10 rounded-2xl px-4 py-3 text-sm font-bold hover:bg-[#f0f6ff] transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#2d1b6b] focus-visible:ring-offset-2 group"
            aria-label={`Call us: ${COMPANY.contact.phone}`}
            tabIndex={expanded ? 0 : -1}
          >
            <div className="w-8 h-8 rounded-xl bg-[#2d1b6b] flex items-center justify-center shrink-0 group-hover:bg-[#1e1149] transition-colors">
              <Phone className="w-4 h-4 text-white" aria-hidden="true" />
            </div>
            <div className="text-left">
              <div className="text-xs text-gray-500 font-medium leading-none mb-0.5">Free call</div>
              <div className="text-[#2d1b6b] font-black tracking-tight">{COMPANY.contact.phone}</div>
            </div>
          </a>

          {/* WhatsApp button */}
          <a
            href={COMPANY.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 bg-white text-green-700 border border-green-200 shadow-lg shadow-black/10 rounded-2xl px-4 py-3 text-sm font-bold hover:bg-green-50 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 group"
            aria-label="Chat with us on WhatsApp"
            tabIndex={expanded ? 0 : -1}
          >
            <div className="w-8 h-8 rounded-xl bg-[#25d366] flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4 text-white" aria-hidden="true" />
            </div>
            <div className="text-left">
              <div className="text-xs text-gray-500 font-medium leading-none mb-0.5">WhatsApp</div>
              <div className="text-green-700 font-black">Let&apos;s Talk</div>
            </div>
          </a>
        </div>

        {/* Main toggle button */}
        <button
          onClick={() => setExpanded((v) => !v)}
          className={cn(
            "w-14 h-14 rounded-2xl shadow-xl flex items-center justify-center transition-all duration-300 focus-visible:ring-2 focus-visible:ring-offset-2",
            expanded
              ? "bg-gray-700 hover:bg-gray-800 focus-visible:ring-gray-600 rotate-0"
              : "bg-linear-to-br from-[#d91e8c] to-[#2d1b6b] hover:from-[#b01572] hover:to-[#1e1149] focus-visible:ring-[#d91e8c]"
          )}
          aria-expanded={expanded}
          aria-label={expanded ? "Close contact options" : "Open contact options"}
        >
          {expanded ? (
            <X className="w-6 h-6 text-white transition-transform duration-200" aria-hidden="true" />
          ) : (
            <Phone className="w-6 h-6 text-white transition-transform duration-200" aria-hidden="true" />
          )}
        </button>
      </div>
    </>
  );
}
