import { useMemo } from 'react'
import { FrostedFolderLookbook } from '@/components/ui/frosted-folder-lookbook'

// Стартовый экран: красная папка-досье с 10 сценариями на весь экран. Клик по листу открывает этот сценарий в тренажёре.
// Превью рисуются как SVG прямо из scenarios.json — без подсказок, где фишинг, а где нет.

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const cut = (t, n) => (t.length > n ? t.slice(0, n - 1) + '…' : t)

// Делит текст на строки не длиннее n символов (по словам), максимум max строк.
function wrap(text, n, max) {
  const lines = []
  let cur = ''
  for (const word of text.split(/\s+/)) {
    if ((cur + ' ' + word).trim().length > n) {
      if (cur) lines.push(cur)
      cur = word
    } else cur = (cur + ' ' + word).trim()
  }
  if (cur) lines.push(cur)
  if (lines.length > max) lines[max - 1] = cut(lines.slice(max - 1).join(' '), n)
  return lines.slice(0, max).map((l) => cut(l, n))
}

function preview(s) {
  const header = s.parts.filter((p) => p.slot === 'header')
  const body = s.parts.filter((p) => p.slot === 'body')
  const isMail = s.kind === 'email'
  const top = isMail
    ? `<circle cx="30" cy="28" r="14" fill="#ff3b4e"/><text x="30" y="33" fill="#fff" font-size="14" font-weight="700" text-anchor="middle">✉</text>
       <text x="54" y="25" fill="#8b94ad" font-size="10">${esc(cut(header[0]?.label ?? 'От', 20))}</text>
       <text x="54" y="40" fill="#e8ecf6" font-size="11">${esc(cut(header[0]?.text ?? '', 34))}</text>`
    : `<circle cx="18" cy="28" r="4" fill="#ff5f57"/><circle cx="31" cy="28" r="4" fill="#febc2e"/><circle cx="44" cy="28" r="4" fill="#28c840"/>
       <rect x="58" y="17" width="228" height="22" rx="11" fill="#060912"/>
       <text x="70" y="32" fill="#e8ecf6" font-size="10" font-family="monospace">${esc(cut(header[0]?.text ?? '', 38))}</text>`
  const subject = isMail && header[1] ? wrap(header[1].text, 28, 2) : []
  let y = 84
  const rows = []
  subject.forEach((l) => { rows.push(`<text x="18" y="${y}" fill="#fff" font-size="14" font-weight="700">${esc(l)}</text>`); y += 19 })
  y += 10
  for (const p of body) {
    if (y > 370) break
    if (p.type === 'input') {
      rows.push(`<rect x="18" y="${y - 14}" width="264" height="26" rx="6" fill="#0f1628" stroke="#3a4560"/><text x="28" y="${y + 3}" fill="#8b94ad" font-size="11">${esc(cut(p.text, 36))}</text>`)
      y += 38
    } else if (p.type === 'button' || p.type === 'link') {
      rows.push(`<text x="18" y="${y}" fill="#3ee0ff" font-size="11" text-decoration="underline">${esc(cut(p.text, 40))}</text>`)
      y += 24
    } else {
      const lines = wrap(p.text, p.type === 'heading' ? 26 : 40, p.type === 'heading' ? 1 : 3)
      for (const l of lines) {
        rows.push(`<text x="18" y="${y}" fill="${p.type === 'heading' ? '#fff' : '#b7bfd4'}" font-size="${p.type === 'heading' ? 15 : 11}" font-weight="${p.type === 'heading' ? 700 : 400}">${esc(l)}</text>`)
        y += p.type === 'heading' ? 22 : 15
      }
      y += 8
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400" font-family="Segoe UI, Arial, sans-serif">
    <rect width="300" height="400" fill="#0b1222"/><rect width="300" height="56" fill="#141d33"/>${top}${rows.join('')}</svg>`
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}

export default function ScamDossier({ scenarios, onPick, defaultOpen = false }) {
  const sheets = useMemo(
    () =>
      scenarios.slice(0, 10).map((s, i) => ({
        image: preview(s),
        alt: `Сценарий ${i + 1}: ${s.title}`,
        code: `№${String(i + 1).padStart(2, '0')}`,
        title: s.title,
        detail: `${s.kind === 'email' ? 'Письмо' : 'Сайт'} · ${s.level}`,
      })),
    [scenarios],
  )

  return (
    <section className="dossier">
      <div className="dossier-head">
        <span className="eyebrow">// антифишинг-тренажёр</span>
        <p>Откройте досье и нажмите на любое из {sheets.length} дел, чтобы начать разбор.</p>
      </div>
      <FrostedFolderLookbook
        title="Антифишинг"
        subtitle="Тренажёр"
        line={`Досье · ${sheets.length} дел`}
        footer="Секретно"
        wordmark="Досье"
        sheets={sheets}
        openLabel="Открыть досье"
        closeLabel="Закрыть досье"
        tint="#ff3b4e"
        paper="#fdf3f4"
        background="#060912"
        height="100svh"
        defaultOpen={defaultOpen}
        onSheetClick={(i) => onPick(scenarios[i].id)}
      />
    </section>
  )
}
