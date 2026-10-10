import { CodeBlock } from './code-block';

interface CodeExampleProps {
  code: string;
  explanation: string;
  filename: string;
  language: string;
  tone?: 'neutral' | 'recommended' | 'avoid';
}

export function CodeExample({ code, explanation, filename, language, tone = 'neutral' }: CodeExampleProps) {
  return (
    <figure>
      <CodeBlock code={code} filename={filename} language={language} tone={tone} />
      <figcaption className="border-l-2 border-accent px-3 py-2 text-sm leading-6 text-muted">{explanation}</figcaption>
    </figure>
  );
}
