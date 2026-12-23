'use client';

import { useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

/** Copies `text` to the clipboard and says so on the button for two seconds. If the browser blocks it, `failed` says what to do instead. */
export default function CopyText({ text, label, done, failed }: { text: string; label: string; done: string; failed: string }) {
  const [copied, setCopied] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      clearTimeout(timer.current);
      setCopied(false);
      setBlocked(true);
      return;
    }
    setBlocked(false);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };
  return (
    <>
      <button type="button" className="btn primary" onClick={copy}>
        {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />} <span aria-live="polite">{copied ? done : label}</span>
      </button>
      <p className="small" role="status">
        {blocked && failed}
      </p>
    </>
  );
}
