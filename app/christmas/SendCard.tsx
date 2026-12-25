"use client";

import { useState, useSyncExternalStore } from "react";
import { christmasLink, christmasShareText } from "@/lib/christmas";
import styles from "./christmas.module.css";

/**
 * "Pass it on": their name and yours make a card link of its own, sent with
 * the phone's share sheet, WhatsApp, or copied. Someone who got a card finds
 * their own name already in "Your name".
 */
const noSubscribe = () => () => {};

export function SendCard({ initialFrom }: { initialFrom: string }) {
  const [to, setTo] = useState("");
  const [from, setFrom] = useState(initialFrom);
  const [copied, setCopied] = useState(false);
  // Browser-only facts: the site's address and whether there's a share sheet (phones).
  const origin = useSyncExternalStore(noSubscribe, () => window.location.origin, () => "https://beagine.com");
  const canShare = useSyncExternalStore(noSubscribe, () => typeof navigator.share === "function", () => false);

  const link = christmasLink(origin, to, from);
  const text = christmasShareText(to, from);

  const share = async () => {
    try {
      await navigator.share({ title: "A Christmas card for you", text, url: link });
    } catch {
      // Closed the share sheet: nothing to do.
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${text} ${link}`);
    } catch {
      // Older browsers: select-and-copy fallback.
      const area = document.createElement("textarea");
      area.value = `${text} ${link}`;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${text} ${link}`)}`;

  return (
    <section className={`${styles.rise} mt-16 w-full rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 text-left sm:p-8`} style={{ animationDelay: "0.75s" }} aria-labelledby="send-card">
      <h2 id="send-card" className="text-2xl font-semibold text-white">
        Pass the warmth on <span aria-hidden>🎄</span>
      </h2>
      <p className="mt-2 text-white/60">Send this card to someone you love. Add their name and it&apos;s made just for them.</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm text-white/50">Their name</span>
          <input
            value={to}
            onChange={(e) => setTo(e.target.value)}
            maxLength={24}
            placeholder="e.g. Auntie Ama"
            autoComplete="off"
            className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3.5 text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#ff5f15]"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm text-white/50">Your name</span>
          <input
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            maxLength={24}
            placeholder="e.g. Kofi"
            autoComplete="given-name"
            className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3.5 text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#ff5f15]"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {canShare ? (
          <button type="button" onClick={share} className="flex-1 rounded-full bg-[#ff5f15] px-6 py-4 text-sm font-semibold text-black transition-opacity hover:opacity-90">
            Send card
          </button>
        ) : null}
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold transition-opacity hover:opacity-90 ${
            canShare ? "border border-white/15 text-white" : "bg-[#ff5f15] text-black"
          }`}
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
          </svg>
          WhatsApp
        </a>
        <button type="button" onClick={copy} className="flex-1 rounded-full border border-white/15 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/5" aria-live="polite">
          {copied ? "Link copied ✓" : "Copy link"}
        </button>
      </div>

      <a href={link} target="_blank" rel="noopener noreferrer" className="mt-4 block truncate text-center text-xs text-white/35 transition-colors hover:text-white/60">
        Preview their card ↗
      </a>
    </section>
  );
}
