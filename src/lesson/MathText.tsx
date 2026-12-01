import katex from 'katex';
import { Fragment, type ReactNode } from 'react';

const DOLLAR = '\u0007';
const restore = (s: string) => s.split(DOLLAR).join('$');

function inline(raw: string, key: string): ReactNode[] {
  const text = raw.replace(/\\\$/g, DOLLAR);
  const out: ReactNode[] = [];
  const re = /\$([^$]+)\$|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0, m: RegExpExecArray | null, i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(restore(text.slice(last, m.index)));
    const k = `${key}-${i++}`;
    if (m[1] !== undefined) {
      const html = katex.renderToString(m[1].split(DOLLAR).join('\\$'), { throwOnError: false, output: 'html' });
      out.push(<span key={k} className="math" dangerouslySetInnerHTML={{ __html: html }} />);
    } else if (m[2] !== undefined) out.push(<strong key={k}>{inline(m[2], k)}</strong>);
    else out.push(<em key={k}>{inline(m[3], k)}</em>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(restore(text.slice(last)));
  return out;
}

/** Renders markdown-lite: paragraphs (blank line), line breaks, **bold**, *em*, $katex$, "- " bullet lists. */
export function MathText({ text, className }: { text: string; className?: string }) {
  const paras = text.trim().split(/\n\s*\n/);
  return (
    <div className={`rich ${className ?? ''}`.trim()}>
      {paras.map((p, pi) => {
        const solo = /^\s*\$([^$]+)\$\s*$/.exec(p);
        if (solo) return <div key={pi} className="math-display" dangerouslySetInnerHTML={{ __html: katex.renderToString(solo[1], { throwOnError: false, displayMode: true }) }} />;
        const lines = p.split('\n');
        if (lines.every((l) => /^\s*- /.test(l))) {
          return <ul key={pi}>{lines.map((l, li) => <li key={li}>{inline(l.replace(/^\s*- /, ''), `${pi}-${li}`)}</li>)}</ul>;
        }
        return <p key={pi}>{lines.map((l, li) => <Fragment key={li}>{li > 0 && <br />}{inline(l, `${pi}-${li}`)}</Fragment>)}</p>;
      })}
    </div>
  );
}
