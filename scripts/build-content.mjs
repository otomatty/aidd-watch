// content/ 以下の Markdown・YAML を読み込み、検証して src/generated/content.json にまとめる。
// Worker は実行時にファイルを読めないため、ビルド時に 1 つの JSON にしてバンドルする。
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'
import { marked } from 'marked'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const CATEGORIES = ['model', 'product', 'method', 'research']
const errors = []
const fail = (file, msg) => errors.push(`${file}: ${msg}`)

// 日付は YYYY / YYYY-MM / YYYY-MM-DD のいずれか(日まで特定できない出来事があるため)
const DATE = /^\d{4}(-\d{2}(-\d{2})?)?$/
const sortKey = (d) => d.padEnd(10, '-00')

function readArticle(file) {
  const raw = readFileSync(join(root, 'content/articles', file), 'utf8')
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!m) return fail(file, '先頭に --- で囲んだフロントマターが必要です')
  let fm
  try {
    fm = parse(m[1])
  } catch (e) {
    return fail(file, `フロントマターの YAML が読めません: ${e.message}`)
  }
  const need = (k) => (fm[k] === undefined || fm[k] === '' ? fail(file, `${k} がありません`) : fm[k])
  for (const k of ['title', 'date', 'category', 'summary', 'status', 'sources']) need(k)
  fm.date = String(fm.date ?? '')
  if (!DATE.test(fm.date)) fail(file, `date は YYYY / YYYY-MM / YYYY-MM-DD で書きます(現在: ${fm.date})`)
  if (!CATEGORIES.includes(fm.category)) fail(file, `category は ${CATEGORIES.join(' / ')} のいずれかです`)
  if (!['confirmed', 'unconfirmed'].includes(fm.status)) fail(file, 'status は confirmed / unconfirmed のいずれかです')
  const sources = Array.isArray(fm.sources) ? fm.sources : []
  if (sources.length === 0) fail(file, 'sources を 1 件以上書きます')
  for (const s of sources) {
    if (!s?.title || !s?.url) fail(file, 'sources の各項目には title と url が必要です')
    else if (!/^https?:\/\//.test(s.url)) fail(file, `出典の URL が不正です: ${s.url}`)
  }
  if (fm.status === 'confirmed' && !fm.checked) fail(file, 'status: confirmed の記事には checked(確認日)が必要です')
  return {
    slug: file.replace(/\.md$/, ''),
    title: fm.title,
    date: fm.date,
    year: fm.date.slice(0, 4),
    category: fm.category,
    summary: fm.summary,
    lead: fm.lead ?? fm.summary,
    status: fm.status,
    checked: fm.checked ? String(fm.checked) : '',
    keyPoints: fm.keyPoints ?? [],
    stats: fm.stats ?? [],
    chart: fm.chart ?? null,
    sources: sources.map((s) => ({ ...s, date: s.date ? String(s.date) : '' })),
    html: marked.parse(m[2].trim(), { async: false }),
  }
}

const articles = readdirSync(join(root, 'content/articles'))
  .filter((f) => f.endsWith('.md'))
  .map(readArticle)
  .filter(Boolean)
  .sort((a, b) => (sortKey(a.date) < sortKey(b.date) ? 1 : sortKey(a.date) > sortKey(b.date) ? -1 : a.slug < b.slug ? 1 : -1))

const yaml = (name) => parse(readFileSync(join(root, 'content', name), 'utf8'))
const site = yaml('site.yaml')
const evidence = yaml('evidence.yaml')

// 他のファイルから参照している記事が実在するかを確認する
const slugs = new Set(articles.map((a) => a.slug))
const mustExist = (slug, where) => slug && !slugs.has(slug) && fail(where, `記事 ${slug} が content/articles にありません`)
for (const s of site.highlights ?? []) mustExist(s, 'site.yaml highlights')
for (const m of site.methods ?? []) mustExist(m.article, 'site.yaml methods')
for (const k of evidence.kpis ?? []) mustExist(k.article, 'evidence.yaml kpis')
for (const s of evidence.studies ?? []) mustExist(s.article, 'evidence.yaml studies')

if (errors.length) {
  console.error(`コンテンツに ${errors.length} 件の問題があります:\n- ` + errors.join('\n- '))
  process.exit(1)
}

mkdirSync(join(root, 'src/generated'), { recursive: true })
writeFileSync(join(root, 'src/generated/content.json'), JSON.stringify({ site, evidence, articles }))
console.log(`content: 記事 ${articles.length} 件(確認済 ${articles.filter((a) => a.status === 'confirmed').length} 件)を取り込みました`)
