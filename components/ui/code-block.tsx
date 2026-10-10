import { CopyCodeButton } from './copy-code-button';

type CodeTone = 'neutral' | 'recommended' | 'avoid';

interface CodeBlockProps {
  code: string;
  compact?: boolean;
  filename?: string;
  language: string;
  tone?: CodeTone;
}

const toneLabel: Record<CodeTone, string> = {
  neutral: 'Reference',
  recommended: 'Recommended',
  avoid: 'Watch for this',
};

const toneStyle: Record<CodeTone, string> = {
  neutral: 'border-line',
  recommended: 'border-accent/50',
  avoid: 'border-line-strong',
};

export function CodeBlock({ code, compact = false, filename, language, tone = 'neutral' }: CodeBlockProps) {
  return (
    <div className={`overflow-hidden rounded-xl border bg-surface ${toneStyle[tone]}`}>
      <div className="flex min-w-0 items-center justify-between gap-2 border-b border-line bg-surface-subtle px-2.5 py-1.5 sm:px-3">
        <div className="flex min-w-0 items-center font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
          <span className="min-w-0 truncate">{filename ?? 'Code sample'}</span>
          <span aria-hidden="true" className="mx-2 text-faint">
            ·
          </span>
          <span className="shrink-0">{language}</span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="hidden font-mono text-[8px] uppercase tracking-[0.1em] text-faint md:inline">
            {toneLabel[tone]}
          </span>
          <CopyCodeButton code={code} />
        </div>
      </div>
      <pre
        className={`${compact ? 'max-h-56 px-3 py-3' : 'max-h-80 px-4 py-4'} overflow-auto font-mono text-[11px] leading-5 text-ink`}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
