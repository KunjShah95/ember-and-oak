"use client";

/**
 * ArticleShare: WhatsApp, X, email, and copy-link actions for an article page.
 * WhatsApp first, because that is how Ahmedabad actually shares restaurant posts.
 */
import { useState } from "react";
import { ArrowUpRight, Check, Link2, Mail, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const pill =
  "inline-flex items-center gap-2 rounded-[2px] border border-line px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-charcoal no-underline transition-colors hover:border-terra hover:text-terra";

export function ArticleShare({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-12 border-t border-line pt-8">
      <p className="m-0 mb-4 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
        Share this story
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={pill}
        >
          <MessageCircle size={14} strokeWidth={1.8} aria-hidden="true" /> WhatsApp
        </a>
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={pill}
        >
          Post to X <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
        </a>
        <a
          href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${title}\n${url}`)}`}
          className={pill}
        >
          <Mail size={14} strokeWidth={1.8} aria-hidden="true" /> Email
        </a>
        <button
          type="button"
          onClick={copy}
          className={cn(pill, copied && "border-terra text-terra")}
          aria-live="polite"
        >
          {copied ? (
            <Check size={14} strokeWidth={1.8} aria-hidden="true" />
          ) : (
            <Link2 size={14} strokeWidth={1.8} aria-hidden="true" />
          )}
          {copied ? "Link copied" : "Copy link"}
        </button>
      </div>
    </div>
  );
}
