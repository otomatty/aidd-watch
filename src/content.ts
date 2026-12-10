import data from './generated/content.json'

export type Category = 'model' | 'product' | 'method' | 'research'

export interface Source {
  title: string
  url: string
  date: string
  kind?: 'primary' | 'secondary'
}
export interface Stat {
  label: string
  value: string
  unit?: string
  note?: string
}
export interface BarRow {
  label: string
  value: number
  display: string
  tone?: 'primary' | 'warning' | 'danger'
}
export interface Chart {
  title?: string
  rows: BarRow[]
  note?: string
}
export interface Article {
  slug: string
  title: string
  date: string
  year: string
  category: Category
  summary: string
  lead: string
  status: 'confirmed' | 'unconfirmed'
  checked: string
  keyPoints: string[]
  stats: Stat[]
  chart: Chart | null
  sources: Source[]
  html: string
}
export interface Site {
  name: string
  updated: string
  headline: string
  lead: string
  highlightsLabel: string
  highlights: string[]
  methods: { date: string; title: string; desc: string; article?: string }[]
  policy: string
}
export interface Evidence {
  kpis: { label: string; value: string; unit: string; chart: 'ring' | 'bars' | 'curve'; percent?: number; desc: string; source: string; article?: string }[]
  adoption: { points: { year: string; value: number }[]; source: string }
  writingVsShipping: { title: string; sub: string; groups: { name: string; tone: 'primary' | 'warning'; rows: BarRow[] }[]; source: string }
  perception: { title: string; sub: string; rows: { label: string; value: number; display: string; faster: boolean }[]; source: string }
  notes: { title: string; desc: string }[]
  kinds: { name: string; desc: string }[]
  studies: { metric: string; value: string; how: string; kind: string; source: string; date: string; article?: string }[]
}

const content = data as unknown as { site: Site; evidence: Evidence; articles: Article[] }

export const site = content.site
export const evidence = content.evidence
/** 新しい順に並んだ全記事 */
export const articles = content.articles

export const CATEGORY_LABEL: Record<Category, string> = {
  model: 'モデル',
  product: 'プロダクト',
  method: '開発手法',
  research: '調査・数値',
}
export const CATEGORY_ORDER: Category[] = ['model', 'product', 'method', 'research']

export const isCategory = (v: string | undefined): v is Category => !!v && (CATEGORY_ORDER as string[]).includes(v)

export const findArticle = (slug: string) => articles.find((a) => a.slug === slug)

/** 同じ種類で、一覧上の位置が近い記事を最大 n 件返す */
export function relatedTo(article: Article, n = 3): Article[] {
  const index = articles.indexOf(article)
  return articles
    .map((a, i) => ({ a, distance: Math.abs(i - index) }))
    .filter(({ a }) => a !== article && a.category === article.category)
    .sort((x, y) => x.distance - y.distance)
    .slice(0, n)
    .map(({ a }) => a)
}

/** 一覧上の前後(newer = より新しい記事) */
export function neighbors(article: Article) {
  const index = articles.indexOf(article)
  return { newer: articles[index - 1], older: articles[index + 1] }
}
