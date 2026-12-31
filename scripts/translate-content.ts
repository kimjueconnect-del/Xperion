// ============================================================
// translate-content.ts — one-time LLM translation of ALL site content
// (products, blogs, legal docs, markets, room sets, testimonials,
// academy) into hi / mr / ta / te / bn.
// Output: /home/z/my-project/work/site/src/i18n-content/<lang>/<file>.json
// ============================================================
import ZAI from 'z-ai-web-dev-sdk'

const LANGS = ['hi', 'mr', 'ta', 'te', 'bn'] as const
const LANG_NAMES: Record<string, string> = {
  hi: 'Hindi (हिन्दी)', mr: 'Marathi (मराठी)', ta: 'Tamil (தமிழ்)', te: 'Telugu (తెలుగు)', bn: 'Bengali (বাংলা)',
}

const SETS = [
  { file: 'products', path: '/tmp/products.json' },
  { file: 'blogs', path: '/tmp/blogs.json' },
  { file: 'legal', path: '/tmp/legal.json' },
  { file: 'markets', path: '/tmp/markets.json' },
  { file: 'roomsets', path: '/tmp/roomsets.json' },
  { file: 'testimonials', path: '/tmp/testimonials.json' },
  { file: 'academy', path: '/tmp/academy.json' },
] as const

const OUT = '/home/z/my-project/work/site/src/i18n-content'

async function translateChunk(zai: any, langCode: string, payload: string, kind: string): Promise<any> {
  const sys = `You are a professional translator for an Indian B2B wholesale marketplace website (Hail Mary, Delhi). Translate the given JSON into ${LANG_NAMES[langCode]}. Rules:
1. Return ONLY valid JSON — no markdown fences, no commentary. The JSON structure, keys, and array lengths must be EXACTLY the same as the input.
2. Translate every human-readable string value (titles, descriptions, headings, paragraphs, list items, labels, excerpts, names, comments, quotes).
3. DO NOT translate: JSON keys, slugs, dates, emails, URLs, code, currency amounts (₹, numbers), proper nouns like "Hail Mary", "Delhi", "Kirti Nagar", "Sadar Bazaar", "Chawri Bazaar", "Seelampur", "Gaffar Market", "Gandhi Nagar", "Nehru Place", "Lajpat Nagar", "Prisma" — keep market names in Latin script, but you may transliterate city/market names in flowing body text where natural.
4. Keep brand name "Hail Mary" untranslated. Keep ISO/certification codes (ISI, ISO, FSC, GST, MOQ, RFQ, LED, UPI, COD) as-is.
5. Natural, fluent ${LANG_NAMES[langCode]} — not word-by-word. Use respectful B2B tone.
6. Keep all placeholders like {n}, %, numbers intact.`

  const completion = await zai.chat.completions.create({
    messages: [
      { role: 'assistant', content: sys },
      { role: 'user', content: `Translate this ${kind} JSON into ${langCode}:\n${payload}` },
    ],
    thinking: { type: 'disabled' },
  })
  const raw = completion.choices[0]?.message?.content || ''
  // strip markdown fences if present
  let txt = raw.trim()
  if (txt.startsWith('```')) txt = txt.replace(/^```(json)?\s*/, '').replace(/```\s*$/, '')
  // Balanced-brace extraction: take the first complete top-level JSON value
  // (guards against truncated or trailing-prose output)
  const balanced = (s: string): string | null => {
    const first = s.search(/[[{]/)
    if (first < 0) return null
    const open = s[first]
    const close = open === '[' ? ']' : '}'
    let depth = 0, inStr = false, esc = false
    for (let i = first; i < s.length; i++) {
      const ch = s[i]
      if (esc) { esc = false; continue }
      if (ch === '\\') { esc = true; continue }
      if (ch === '"') { inStr = !inStr; continue }
      if (inStr) continue
      if (ch === open) depth++
      else if (ch === close) {
        depth--
        if (depth === 0) return s.slice(first, i + 1)
      }
    }
    return null
  }

  // Repair for the model's quoting slip: an unescaped inner '"' shows up as
  // `"key":"val"ue"` — the quote splits the string and breaks parsing. Walk
  // the token stream: when a closing quote is IMMEDIATELY followed by a
  // character that cannot legally follow a string end (i.e. not one of
  // , } ] : or end), that quote was actually an inner quote — escape it.
  const repairQuotes = (s: string): string => {
    let out = ''
    let inStr = false, esc = false
    for (let i = 0; i < s.length; i++) {
      const ch = s[i]
      if (esc) { out += ch; esc = false; continue }
      if (inStr && ch === '\\') { out += ch; esc = true; continue }
      if (ch === '"') {
        if (!inStr) {
          inStr = true; out += ch; continue
        }
        // candidate string-end quote — check the next non-space char
        let j = i + 1
        while (j < s.length && /\s/.test(s[j])) j++
        const next = s[j] || ''
        if (next === '' || ',]}:'.includes(next)) {
          inStr = false; out += ch // legit end
        } else {
          out += '\\"' // inner quote — escape it
        }
        continue
      }
      out += ch
    }
    return out
  }

  const tryParse = (t: string): any => JSON.parse(t)
  const candidates = [balanced(txt), txt, balanced(repairQuotes(txt)), repairQuotes(txt)]
  let lastErr: any = null
  for (const c of candidates) {
    if (!c) continue
    try { return tryParse(c) } catch (e) { lastErr = e }
  }
  throw lastErr || new Error('no parseable JSON in model output')
}

// Deep-verify: same structure (keys at each level, same array length)
function verifyStructure(a: any, b: any, path = ''): string[] {
  const errs: string[] = []
  if (Array.isArray(a)) {
    if (!Array.isArray(b)) return [`${path}: expected array`]
    if (a.length !== b.length) return [`${path}: array length ${a.length} -> ${b.length}`]
    a.forEach((v, i) => errs.push(...verifyStructure(v, b[i], `${path}[${i}]`)))
    return errs
  }
  if (a && typeof a === 'object') {
    if (!b || typeof b !== 'object') return [`${path}: expected object`]
    for (const k of Object.keys(a)) {
      if (!(k in b)) errs.push(`${path}.${k}: missing`)
      else errs.push(...verifyStructure(a[k], b[k], `${path}.${k}`))
    }
    return errs
  }
  return errs
}

async function main() {
  const zai = await ZAI.create()
  const fs = await import('node:fs/promises')

  for (const lang of LANGS) {
    const dir = `${OUT}/${lang}`
    await fs.mkdir(dir, { recursive: true })

    for (const set of SETS) {
      const target = `${dir}/${set.file}.json`
      try { await fs.access(target); console.log(`✓ ${lang}/${set.file}.json exists, skip`); continue } catch {}

      const src = JSON.parse(await Bun.file(set.path).text())
      // Chunking strategy:
      // - Legal: each doc (TERMS/PRIVACY/...) is one chunk; big docs split per-section
      // - Arrays (blogs, products, ...): pack items into chunks of ≤2800 chars
      // - Object maps: pack keys into chunks of ≤2800 chars
      // Keeps every request well under the 4095-token completion cap (Devanagari/
      // Tamil text runs ~1 token per 2 chars, so 2800 chars → ~2400 out tokens).
      const MAXCH = 2800
      const chunkArray = (arr: any[]): { key: string; data: any }[] => {
        const out: { key: string; data: any }[] = []
        let buf: any[] = [], size = 0
        for (const item of arr) {
          const s = JSON.stringify(item).length
          if (buf.length && size + s > MAXCH) { out.push({ key: String(out.length), data: buf }); buf = []; size = 0 }
          buf.push(item); size += s
          // single item larger than MAXCH (giant legal section) → its own chunk
        }
        if (buf.length) out.push({ key: String(out.length), data: buf })
        return out
      }
      const chunks: { key: string; data: any }[] = []
      if (Array.isArray(src)) {
        chunks.push(...chunkArray(src))
      } else if (set.file === 'legal') {
        // object of docs; split each doc's sections array into chunks.
        // The model sees only {meta, sections} — the doc key and part index
        // live in the chunk key (never sent to the model, never translated).
        for (const k of Object.keys(src)) {
          const doc = src[k]
          const meta = { title: doc.title, subtitle: doc.subtitle, updated: doc.updated }
          const secChunks = chunkArray(doc.sections)
          secChunks.forEach((c, i) => chunks.push({ key: `${k}.${i}`, data: { meta, sections: c.data } }))
        }
      } else {
        // generic object map — pack per top-level key
        for (const k of Object.keys(src)) chunks.push({ key: k, data: { [k]: src[k] } })
      }

      const results: any[] = []
      let retried = 0
      let skipped = 0
      for (const ch of chunks) {
        let done = false
        for (let attempt = 0; attempt < 4 && !done; attempt++) {
          try {
            const out = await translateChunk(zai, lang, JSON.stringify(ch.data), set.file)
            const errs = verifyStructure(ch.data, out)
            if (errs.length && attempt < 3) { console.log(`  retry ${lang}/${set.file}/${ch.key}: ${errs[0]}`); retried++; continue }
            results.push({ key: ch.key, data: out })
            done = true
          } catch (e: any) {
            if (attempt >= 3) {
              // Last resort: skip this chunk and note it — the set still
              // completes with the remaining chunks.
              console.log(`  SKIP ${lang}/${set.file}/${ch.key}: ${e.message}`)
              skipped++
              done = true
            } else {
              await new Promise(r => setTimeout(r, 1500))
            }
          }
        }
      }
      if (skipped) console.log(`  ⚠ ${lang}/${set.file}: ${skipped} chunk(s) skipped`)

      // Reassemble per set type
      let final: any
      if (set.file === 'legal') {
        // Group by the doc key from OUR chunk key ('TERMS.0' → 'TERMS'),
        // order by part index, and fill missing chunks from the English
        // source so every doc is complete regardless of model slips.
        const srcDocs = src as Record<string, any>
        final = {}
        for (const docKey of Object.keys(srcDocs)) {
          const parts = results
            .filter((r) => r.key.split('.')[0] === docKey)
            .sort((a, b) => Number(a.key.split('.')[1]) - Number(b.key.split('.')[1]))
          const first = parts[0]?.data
          const enDoc = srcDocs[docKey]
          const secChunks = chunkArray(enDoc.sections)
          const expectedChunks = secChunks.length
          const sections: any[] = []
          for (let i = 0; i < expectedChunks; i++) {
            const hit = parts.find((p) => p.key === `${docKey}.${i}`)
            if (hit) sections.push(...(hit.data.sections ?? []))
            else sections.push(...secChunks[i].data) // English fallback
          }
          final[docKey] = {
            title: first?.meta?.title ?? enDoc.title,
            subtitle: first?.meta?.subtitle ?? enDoc.subtitle,
            updated: first?.meta?.updated ?? enDoc.updated,
            sections,
          }
        }
      } else if (Array.isArray(src)) {
        // Place results positionally by chunk key; a skipped chunk falls
        // back to the English source item at that index so the set always
        // has exactly src.length items.
        const byIdx = new Map<string, any>()
        for (const r of results) byIdx.set(String(r.key), r.data)
        const srcArr = src as any[]
        final = srcArr.map((item, i) => {
          const hit = byIdx.get(String(i))
          const items = Array.isArray(hit) ? hit : (hit ? [hit] : null)
          return items && items.length ? items[0] : item // fallback: English
        })
      } else {
        final = Object.assign({}, ...results.map((r: any) => r.data))
      }

      await fs.writeFile(target, JSON.stringify(final, null, 1), 'utf-8')
      console.log(`✓ ${lang}/${set.file}.json (${retried} retries)`)
    }
  }
  console.log('ALL DONE')
}

main().catch(e => { console.error('FATAL', e.message); process.exit(1) })
