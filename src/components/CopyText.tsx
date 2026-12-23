'use client';

import { useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

/** Copies `text` to the clipboard and says so on the button for two seconds. */
export default function CopyText({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // clipboard blocked: the letter is on the page to select by hand
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button type="button" className="btn primary" onClick={copy}>
      {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />} <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
