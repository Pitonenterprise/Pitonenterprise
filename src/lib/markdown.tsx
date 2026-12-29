import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Faq } from './faq'

// Small renderer for our own articles: ## headings, paragraphs, lists, tables, **bold** and [links](/path).

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
    if (link) return <Link key={i} href={link[2]}>{link[1]}</Link>
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={i}>{part.slice(2, -2)}</strong>
    return part
  })
}

const cells = (row: string) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())

function Table({ rows }: { rows: string[] }) {
  const [head, , ...body] = rows.map(cells)
  return (
    <div className="overflow-x-auto rounded-md border border-line bg-white" tabIndex={0} role="region" aria-label={`Table: ${head.join(', ')}`}>
      <table className="w-full min-w-[620px] text-left text-[14.5px]">
        <thead className="bg-gold-soft/30 text-foreground">
          <tr>{head.map((h, i) => <th key={i} scope="col" className="px-4 py-3 font-medium">{inline(h)}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-line">
          {body.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="px-4 py-3 font-medium text-foreground">{inline(c)}</th>
                ) : (
                  <td key={j} className="px-4 py-3">{inline(c)}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const KINDS: [string, RegExp][] = [
  ['h2', /^## /],
  ['table', /^\|/],
  ['ol', /^\d+\. /],
  ['ul', /^- /],
]
const kindOf = (line: string) => KINDS.find(([, re]) => re.test(line))?.[0] ?? 'p'

export function Markdown({ text }: { text: string }) {
  const groups: { kind: string; lines: string[] }[] = []
  for (const line of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const kind = kindOf(line)
    const last = groups[groups.length - 1]
    if (last?.kind === kind && kind !== 'p' && kind !== 'h2') last.lines.push(line)
    else groups.push({ kind, lines: [line] })
  }
  return (
    <>
      {groups.map(({ kind, lines }, i) => {
        if (kind === 'h2') return <h2 key={i}>{inline(lines[0].slice(3))}</h2>
        if (kind === 'table') return <Table key={i} rows={lines} />
        if (kind === 'ol') return <ol key={i}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+\. /, ''))}</li>)}</ol>
        if (kind === 'ul') return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>
        return <p key={i}>{inline(lines[0])}</p>
      })}
    </>
  )
}

export function splitFaq(markdown: string): { text: string; faqs: Faq[] } {
  const [text, faq = ''] = markdown.split('\n## FAQ\n')
  return { text, faqs: [...faq.matchAll(/^Q: (.+)\nA: (.+)$/gm)].map((m) => ({ q: m[1], a: m[2] })) }
}
