// 全ページを実際に描画し、応答コードとサイト内リンク切れを確認する。
import app from '../src/index'
import { articles } from '../src/content'

const paths = ['/', '/timeline', '/timeline?cat=model', '/timeline?cat=method', '/evidence', ...articles.map((a) => `/articles/${a.slug}`)]
const problems: string[] = []
const links = new Set<string>()

for (const path of paths) {
  const res = await app.request(path)
  const html = await res.text()
  if (res.status !== 200) problems.push(`${path}: HTTP ${res.status}`)
  if (!html.includes('</html>')) problems.push(`${path}: HTML が途中で切れています`)
  if (/undefined|\[object Object\]|NaN/.test(html.replace(/<svg[\s\S]*?<\/svg>/g, ''))) problems.push(`${path}: undefined などの文字列が表示されています`)
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) links.add(m[1])
}
for (const link of links) {
  if (link === '/styles.css') continue
  const res = await app.request(link)
  if (res.status !== 200) problems.push(`リンク切れ: ${link} (HTTP ${res.status})`)
}
const missing = await app.request('/articles/no-such-article')
if (missing.status !== 404) problems.push('存在しない記事が 404 になっていません')

if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log(`check: ${paths.length} ページ、サイト内リンク ${links.size} 件を確認しました`)
