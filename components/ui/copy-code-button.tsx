'use client';

import { useState } from 'react';

interface CopyCodeButtonProps {
  code: string;
}

export function CopyCodeButton({ code }: CopyCodeButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  }

  const label = status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy failed' : 'Copy';

  return (
    <button
      className="rounded-md border border-line px-2 py-1 text-[10px] font-semibold normal-case tracking-normal text-muted transition-[border-color,color,transform] duration-200 hover:border-line-strong hover:text-ink active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
      onClick={copy}
      type="button"
    >
      {label}
      <span aria-live="polite" className="sr-only">
        {status === 'copied' ? 'Code copied to clipboard.' : status === 'failed' ? 'Unable to copy code.' : ''}
      </span>
    </button>
  );
}
