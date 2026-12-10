import { Hono } from 'hono'
import { raw } from 'hono/html'
import type { Child } from 'hono/jsx'
import * as art from './art'
import {
  articles,
  evidence,
  site,
  findArticle,
  isCategory,
  neighbors,
  relatedTo,
  CATEGORY_LABEL,
  CATEGORY_ORDER,
  type Article,
  type BarRow,
  type Category,
} from './content'

const app = new Hono()

// ---------------------------------------------------------------- 共通部品

const TONE: Record<Category, string> = { model: 'blue', product: 'green', method: 'amber', research: 'purple' }
const KIND_TONE: Record<string, string> = { ランダム化比較: 'blue', 観測データ: 'green', ベンチマーク: 'purple', アンケート: 'amber' }
const articleUrl = (a: Article) => `/articles/${a.slug}`

const NAV = [
  { href: '/', label: 'トップ', key: 'home' },
  { href: '/timeline', label: 'タイムライン', key: 'timeline' },
  { href: '/evidence', label: '数値・エビデンス', key: 'evidence' },
] as const
type NavKey = (typeof NAV)[number]['key']

const Layout = (props: { title?: string; description?: string; current?: NavKey; footnote?: string; children: Child }) => (
  <html lang="ja">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      {/* URL を知っている人だけに見せる運用のため、検索エンジンには載せない */}
      <meta name="robots" content="noindex" />
      <title>{props.title ? `${props.title} | ${site.name}` : site.name}</title>
      <meta name="description" content={props.description ?? site.lead} />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Noto+Sans+JP:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
      />
      <link rel="stylesheet" href="/styles.css" />
    </head>
    <body>
      <header class="site-header">
        <div class="container site-header__inner">
          <a href="/" class="brand">
            <span class="brand__mark" aria-hidden="true"></span>
            {site.name}
          </a>
          <nav aria-label="メイン" class="nav">
            {NAV.map((n) => (
              <a href={n.href} aria-current={props.current === n.key ? 'page' : undefined}>
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      {props.children}
      <footer class="site-footer">
        <div class="container">{props.footnote ?? site.policy}</div>
      </footer>
    </body>
  </html>
)

const Tag = ({ category }: { category: Category }) => <span class={`tag tone-${TONE[category]}`}>{CATEGORY_LABEL[category]}</span>

const Status = ({ status }: { status: Article['status'] }) =>
  status === 'confirmed' ? <span class="status">確認済</span> : <span class="status status--warn">要確認</span>

const Tile = ({ category, size = 56 }: { category: Category; size?: number }) => (
  <div class={`tile tone-${TONE[category]}`} style={`--tile: ${size}px`} aria-hidden="true">
    {raw(art.catIcon[category])}
  </div>
)

/** 一覧では出典を「1件目 ほか N 件」に短縮する(全件は記事詳細に載せる) */
const sourceSummary = (a: Article) => a.sources[0].title + (a.sources.length > 1 ? ` ほか${a.sources.length - 1}件` : '')

const SourceLine = ({ article }: { article: Article }) => (
  <div class="meta">
    出典: {sourceSummary(article)} ・ <Status status={article.status} />
  </div>
)

/** 横棒グラフ。最大値を基準に長さを決める */
const Bars = ({ rows, tone = 'primary' }: { rows: BarRow[]; tone?: string }) => {
  const max = Math.max(...rows.map((r) => r.value))
  return (
    <>
      {rows.map((r) => (
        <div class="hbar">
          <div class="hbar__label">{r.label}</div>
          <div class="hbar__track">
            <div class={`hbar__bar bar-${r.tone ?? tone}`} style={`width: ${Math.round((r.value / max) * 80)}%`}></div>
            <div class="hbar__value">{r.display}</div>
          </div>
        </div>
      ))}
    </>
  )
}

const Ring = ({ percent, label }: { percent: number; label: string }) => {
  const length = 2 * Math.PI * 22
  const on = (length * percent) / 100
  return (
    <svg viewBox="0 0 56 56" role="img" aria-label={label} class="mini">
      <circle cx="28" cy="28" r="22" style="fill: none; stroke: #E5E7EB; stroke-width: 8" />
      <circle
        cx="28"
        cy="28"
        r="22"
        transform="rotate(-90 28 28)"
        style={`fill: none; stroke: #1677FF; stroke-width: 8; stroke-dasharray: ${on.toFixed(1)} ${(length - on).toFixed(1)}`}
      />
    </svg>
  )
}

// ---------------------------------------------------------------- トップ

app.get('/', (c) => {
  const highlights = site.highlights.map(findArticle).filter((a): a is Article => !!a)
  const latest = articles.filter((a) => !highlights.includes(a)).slice(0, 5)
  const maxAdoption = Math.max(...evidence.adoption.points.map((p) => p.value))

  return c.html(
    <Layout current="home">
      <section class="hero">
        <div class="container hero__inner">
          <div class="hero__text">
            <div class="eyebrow">LAST UPDATED {site.updated}</div>
            <h1>{site.headline}</h1>
            <p class="lead">{site.lead}</p>
          </div>
          <div class="card hero__art">
            {raw(art.hero)}
            <div class="hero__years" aria-hidden="true">
              <span>2022</span>
              <span>2023</span>
              <span>2024</span>
              <span>2025</span>
              <span>2026</span>
            </div>
          </div>
        </div>
      </section>

      <main class="container page">
        <section class="section">
          <div class="section__head section__head--start">
            <h2>今月の要点</h2>
            <span class="tag tone-blue mono">{site.highlightsLabel}</span>
          </div>
          <div class="grid grid--feature">
            {highlights.map((a) => (
              <article class="card card--flush">
                <div class={`thumb tone-${TONE[a.category]}`} aria-hidden="true">
                  {raw(art.wide[a.category])}
                </div>
                <div class="card__body">
                  <div class="row">
                    <Tag category={a.category} />
                    <span class="date">{a.date}</span>
                  </div>
                  <h3>{a.title}</h3>
                  <p class="support">{a.summary}</p>
                  <SourceLine article={a} />
                  <a href={articleUrl(a)} class="more">
                    詳しく読む
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section class="section">
          <div class="section__head">
            <h2>主要な数値</h2>
            <a href="/evidence" class="more">
              根拠と調査方法を見る
            </a>
          </div>
          <div class="grid grid--kpi">
            {evidence.kpis.map((k) => (
              <div class="card kpi">
                <div class="kpi__label">{k.label}</div>
                <div class="kpi__main">
                  <div class="kpi__value">
                    {k.value}
                    <span>{k.unit}</span>
                  </div>
                  {k.chart === 'ring' ? (
                    <Ring percent={k.percent ?? 0} label={`100%のうち${k.percent}%`} />
                  ) : (
                    <span class="mini-wrap">{raw(k.chart === 'bars' ? art.miniBars : art.miniCurve)}</span>
                  )}
                </div>
                <div class="support">{k.desc}</div>
                <div class="meta kpi__source">
                  出典: {k.source}
                  {k.article && (
                    <>
                      {' '}
                      ・ <a href={`/articles/${k.article}`}>記事を読む</a>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section class="split">
          <div class="split__main section">
            <div class="section__head">
              <h2>そのほかの最近の動き</h2>
              <a href="/timeline" class="more">
                タイムラインですべて見る
              </a>
            </div>
            <div class="card list">
              {latest.map((a) => (
                <a href={articleUrl(a)} class="list__row">
                  <span class="date list__date">{a.date}</span>
                  <Tile category={a.category} size={48} />
                  <span class="list__body">
                    <span class="row">
                      <Tag category={a.category} />
                      <span class="list__title">{a.title}</span>
                    </span>
                    <span class="meta">
                      出典: {sourceSummary(a)} ・ <Status status={a.status} />
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div class="split__side section">
            <div class="section__head">
              <h2>AIツール利用率の推移</h2>
            </div>
            <div class="card chart-card">
              <div
                class="vbars"
                role="img"
                aria-label={'AIツールを使う開発者の割合。' + evidence.adoption.points.map((p) => `${p.year}年${p.value}%`).join('、')}
              >
                {evidence.adoption.points.map((p) => (
                  <div class="vbars__col">
                    <div class="vbars__value">{p.value}%</div>
                    <div class="vbars__bar" style={`height: ${Math.round((p.value / maxAdoption) * 140)}px`}></div>
                  </div>
                ))}
              </div>
              <div class="vbars__axis">
                {evidence.adoption.points.map((p) => (
                  <div>{p.year}</div>
                ))}
              </div>
              <div class="meta">出典: {evidence.adoption.source}</div>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="section__head">
            <h2>開発手法の変遷</h2>
          </div>
          <div class="grid grid--method">
            {site.methods.map((m, i) => {
              const body = (
                <>
                  <div class="thumb thumb--method tone-amber" aria-hidden="true">
                    {raw(art.method[i % art.method.length])}
                  </div>
                  <div class="card__body">
                    <div class="row row--between mono meta">
                      <span class="step">{String(i + 1).padStart(2, '0')}</span>
                      <span>{m.date}</span>
                    </div>
                    <h3>{m.title}</h3>
                    <p class="support">{m.desc}</p>
                  </div>
                </>
              )
              return m.article ? (
                <a href={`/articles/${m.article}`} class="card card--flush card--link">
                  {body}
                </a>
              ) : (
                <div class="card card--flush">{body}</div>
              )
            })}
          </div>
        </section>
      </main>
    </Layout>,
  )
})

// ---------------------------------------------------------------- タイムライン

app.get('/timeline', (c) => {
  const q = c.req.query('cat')
  const cat = isCategory(q) ? q : undefined
  const shown = cat ? articles.filter((a) => a.category === cat) : articles
  const years = [...new Set(shown.map((a) => a.year))]
  const filters = [
    { href: '/timeline', label: 'すべて', count: articles.length, on: !cat },
    ...CATEGORY_ORDER.map((k) => ({
      href: `/timeline?cat=${k}`,
      label: CATEGORY_LABEL[k],
      count: articles.filter((a) => a.category === k).length,
      on: cat === k,
    })),
  ]

  return c.html(
    <Layout
      title="タイムライン"
      current="timeline"
      footnote="「確認済」は出典と照合した項目、「要確認」は一次情報との照合がまだの項目です。日付が月までの項目は、日が特定できていないものです。"
    >
      <main class="container page page--tight">
        <section>
          <h1>タイムライン</h1>
          <p class="lead">
            ChatGPT の登場前夜から現在まで。モデル、プロダクト、開発手法、調査結果を新しい順に並べています。種類で絞り込めます。
          </p>
          <nav aria-label="種類で絞り込む" class="chips">
            {filters.map((f) => (
              <a href={f.href} class="chip" aria-current={f.on ? 'true' : undefined}>
                {f.label}({f.count})
              </a>
            ))}
          </nav>
          <div class="jump">
            <span>{shown.length} 件を表示</span>
            <span>年へ移動:</span>
            {years.map((y) => (
              <a href={`#y${y}`} class="mono">
                {y}
              </a>
            ))}
          </div>
        </section>

        <div>
          {years.map((y) => (
            <section id={`y${y}`} class="year">
              <h2 class="year__label mono">{y}</h2>
              <div class="year__events">
                {shown
                  .filter((a) => a.year === y)
                  .map((a) => (
                    <article class="card event">
                      <div class="date event__date">{a.date}</div>
                      <Tile category={a.category} />
                      <div class="event__body">
                        <div class="row">
                          <Tag category={a.category} />
                          <h3>
                            <a href={articleUrl(a)}>{a.title}</a>
                          </h3>
                        </div>
                        <p class="support">{a.summary}</p>
                        <SourceLine article={a} />
                      </div>
                    </article>
                  ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </Layout>,
  )
})

// ---------------------------------------------------------------- 数値・エビデンス

app.get('/evidence', (c) => {
  const e = evidence
  return c.html(
    <Layout title="数値・エビデンス" current="evidence">
      <main class="container page">
        <section>
          <h1>数値・エビデンス</h1>
          <p class="lead">
            AI駆動開発の効果を示す数値を、調査の種類と出典つきで一覧にしています。ツールや手法を選ぶときの根拠として使えます。
          </p>
        </section>

        <section class="split split--narrow">
          <div class="split__main card card--pad">
            <div>
              <h2 class="h-card">{e.writingVsShipping.title}</h2>
              <p class="support muted">{e.writingVsShipping.sub}</p>
            </div>
            <div class="stack" role="img" aria-label={e.writingVsShipping.groups.flatMap((g) => g.rows.map((r) => `${r.label} ${r.display}`)).join('、')}>
              {(() => {
                // 2 つのグループで同じ目盛りを使う
                const max = Math.max(...e.writingVsShipping.groups.flatMap((g) => g.rows.map((r) => r.value)))
                return e.writingVsShipping.groups.map((g) => (
                  <>
                    <div class={`group-label text-${g.tone}`}>{g.name}</div>
                    {g.rows.map((r) => (
                      <div class="hbar">
                        <div class="hbar__label">{r.label}</div>
                        <div class="hbar__track">
                          <div class={`hbar__bar bar-${g.tone}`} style={`width: ${Math.round((r.value / max) * 80)}%`}></div>
                          <div class="hbar__value">{r.display}</div>
                        </div>
                      </div>
                    ))}
                  </>
                ))
              })()}
            </div>
            <div class="meta card__foot">出典: {e.writingVsShipping.source}</div>
          </div>
          <aside class="split__side card card--pad card--warn">
            <h2 class="h-card">数値を読むときの注意</h2>
            {e.notes.map((n) => (
              <div>
                <h3>{n.title}</h3>
                <p class="support">{n.desc}</p>
              </div>
            ))}
          </aside>
        </section>

        <section class="split split--narrow">
          <div class="split__main card card--pad">
            <div>
              <h2 class="h-card">{e.perception.title}</h2>
              <p class="support muted">{e.perception.sub}</p>
            </div>
            <div class="stack" role="img" aria-label={e.perception.rows.map((r) => `${r.label}は${r.display}`).join('、')}>
              <div class="diverge diverge--head meta">
                <div class="diverge__label"></div>
                <div class="diverge__track diverge__track--between">
                  <span>時間が増えた(遅い)</span>
                  <span>時間が減った(速い)</span>
                </div>
              </div>
              {e.perception.rows.map((r) => (
                <div class="diverge">
                  <div class="diverge__label">{r.label}</div>
                  <div class="diverge__track">
                    <div class="diverge__half diverge__half--neg">
                      {!r.faster && (
                        <>
                          <div class="hbar__value">{r.display}</div>
                          <div class="hbar__bar bar-danger bar--left" style={`width: ${Math.min(90, r.value * 3)}%`}></div>
                        </>
                      )}
                    </div>
                    <div class="diverge__axis"></div>
                    <div class="diverge__half">
                      {r.faster && (
                        <>
                          <div class="hbar__bar bar-primary bar--right" style={`width: ${Math.min(90, r.value * 3)}%`}></div>
                          <div class="hbar__value">{r.display}</div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div class="meta card__foot">出典: {e.perception.source}</div>
          </div>
          <div class="split__side card card--pad">
            <h2 class="h-card">調査の種類</h2>
            {e.kinds.map((k) => (
              <div class="kind">
                <div class={`tile tone-${KIND_TONE[k.name] ?? 'blue'}`} style="--tile: 40px" aria-hidden="true">
                  {raw((art.kind as Record<string, string>)[k.name] ?? '')}
                </div>
                <div>
                  <h3 class={`text-${KIND_TONE[k.name] ?? 'blue'}`}>{k.name}</h3>
                  <p class="support">{k.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section class="section">
          <div class="section__head">
            <h2>調査一覧</h2>
          </div>
          <div class="table-wrap">
            <table class="table">
              <thead>
                <tr>
                  <th scope="col" style="width: 21%">指標</th>
                  <th scope="col" style="width: 14%">数値</th>
                  <th scope="col" style="width: 34%">対象・方法</th>
                  <th scope="col" style="width: 12%">種類</th>
                  <th scope="col" style="width: 19%">出典・時期</th>
                </tr>
              </thead>
              <tbody>
                {e.studies.map((s) => (
                  <tr>
                    <th scope="row">{s.article ? <a href={`/articles/${s.article}`}>{s.metric}</a> : s.metric}</th>
                    <td class="table__value">{s.value}</td>
                    <td>{s.how}</td>
                    <td class={`table__kind text-${KIND_TONE[s.kind] ?? 'blue'}`}>{s.kind}</td>
                    <td class="muted">
                      {s.source}
                      <br />
                      <span class="date date--small">{s.date}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </Layout>,
  )
})

// ---------------------------------------------------------------- 記事詳細

app.get('/articles/:slug', (c) => {
  const a = findArticle(c.req.param('slug'))
  if (!a) return c.notFound()
  const { newer, older } = neighbors(a)
  const related = relatedTo(a)

  return c.html(
    <Layout
      title={a.title}
      description={a.summary}
      current="timeline"
      footnote="本文は出典の内容を要約したものです。「このサイトの見解」と明記した部分は編集者の解釈で、出典の主張ではありません。"
    >
      <main class="container page page--article">
        <header>
          <nav aria-label="現在位置" class="crumbs">
            <a href="/timeline">タイムライン</a>
            <span aria-hidden="true">/</span>
            <a href={`/timeline#y${a.year}`}>{a.year}年</a>
            <span aria-hidden="true">/</span>
            <span>この記事</span>
          </nav>
          <div class="row article__meta">
            <Tag category={a.category} />
            <span class="date">{a.date}</span>
            <span class={a.status === 'confirmed' ? 'tag tone-green' : 'tag tone-amber'}>{a.status === 'confirmed' ? '確認済' : '要確認'}</span>
          </div>
          <h1>{a.title}</h1>
          <p class="lead">{a.lead}</p>
        </header>

        <div class={`thumb thumb--hero tone-${TONE[a.category]}`} aria-hidden="true">
          {raw(art.wide[a.category])}
        </div>

        <div class="split split--article">
          <article class="split__main article">
            {a.stats.length > 0 && (
              <div class="grid grid--stat">
                {a.stats.map((s) => (
                  <div class="card kpi">
                    <div class="kpi__label">{s.label}</div>
                    <div class="kpi__value">
                      {s.value}
                      <span>{s.unit}</span>
                    </div>
                    {s.note && <div class="support">{s.note}</div>}
                  </div>
                ))}
              </div>
            )}
            <div class="prose">{raw(a.html)}</div>
            {a.chart && (
              <section class="section section--tight">
                {a.chart.title && <h2>{a.chart.title}</h2>}
                <div class="card card--pad">
                  <div class="stack" role="img" aria-label={a.chart.rows.map((r) => `${r.label} ${r.display}`).join('、')}>
                    <Bars rows={a.chart.rows} />
                  </div>
                  {a.chart.note && <div class="meta card__foot">{a.chart.note}</div>}
                </div>
              </section>
            )}
          </article>

          <aside class="split__side aside">
            {a.keyPoints.length > 0 && (
              <div class="card aside__card">
                <h2>要点</h2>
                <ul class="support">
                  {a.keyPoints.map((k) => (
                    <li>{k}</li>
                  ))}
                </ul>
              </div>
            )}
            <div class="card aside__card">
              <h2>出典</h2>
              <ol class="sources">
                {a.sources.map((s) => (
                  <li>
                    <a href={s.url} rel="noopener noreferrer" target="_blank">
                      {s.title}
                    </a>
                    <span class="date date--small">
                      {[s.date, s.kind === 'secondary' ? '二次情報' : '一次情報'].filter(Boolean).join(' ・ ')}
                    </span>
                  </li>
                ))}
              </ol>
              <div class="meta card__foot">{a.checked ? `確認日: ${a.checked}` : '一次情報との照合がまだの項目です'}</div>
            </div>
            {related.length > 0 && (
              <div class="card aside__card aside__card--list">
                <h2>関連する項目</h2>
                {related.map((r) => (
                  <a href={articleUrl(r)} class="related">
                    <Tile category={r.category} size={48} />
                    <span>
                      <span class="date date--small">{r.date}</span>
                      <span class="related__title">{r.title}</span>
                    </span>
                  </a>
                ))}
              </div>
            )}
          </aside>
        </div>

        <nav aria-label="前後の記事" class="pager">
          {older ? (
            <a href={articleUrl(older)} class="card pager__link">
              <span class="meta">前の項目 ・ {older.date}</span>
              <span class="pager__title">{older.title}</span>
            </a>
          ) : (
            <span></span>
          )}
          {newer ? (
            <a href={articleUrl(newer)} class="card pager__link pager__link--next">
              <span class="meta">次の項目 ・ {newer.date}</span>
              <span class="pager__title">{newer.title}</span>
            </a>
          ) : (
            <span></span>
          )}
        </nav>
      </main>
    </Layout>,
  )
})

// ---------------------------------------------------------------- 404

app.notFound((c) =>
  c.html(
    <Layout title="ページが見つかりません">
      <main class="container page">
        <section>
          <h1>ページが見つかりません</h1>
          <p class="lead">URL が変わったか、記事が削除された可能性があります。</p>
          <p>
            <a href="/timeline" class="more">
              タイムラインから探す
            </a>
          </p>
        </section>
      </main>
    </Layout>,
    404,
  ),
)

export default app
