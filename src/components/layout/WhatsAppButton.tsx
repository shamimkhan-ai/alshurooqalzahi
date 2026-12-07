"use client";

import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/utils";

export function WhatsAppButton({ number }: { number?: string }) {
  const href = whatsappHref(number, "Hello, I would like to enquire about your services.");
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] py-3 pl-3 pr-4 text-sm font-semibold text-white shadow-card-hover transition-transform hover:scale-105"
    >
      <MessageCircle className="h-5 w-5" /> WhatsApp
    </a>
  );
}
