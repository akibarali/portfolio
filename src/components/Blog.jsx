import { Link } from 'react-router-dom'
import { posts } from '../data/posts.js'

const MONTHS = [
  'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
  'Iyul', 'Avgust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr',
]

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return `${d.getDate()} ${MONTHS[d.getMonth()]}, ${d.getFullYear()}`
}

function groupPosts(items) {
  const byYear = new Map()
  for (const post of items) {
    const d = new Date(post.date)
    const year = d.getFullYear()
    const month = MONTHS[d.getMonth()]
    if (!byYear.has(year)) byYear.set(year, new Map())
    const byMonth = byYear.get(year)
    if (!byMonth.has(month)) byMonth.set(month, [])
    byMonth.get(month).push(post)
  }
  return byYear
}

export default function Blog() {
  const sorted = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date))
  const grouped = groupPosts(sorted)

  return (
    <>
      <section className="section-title">
        <div className="container">
          <div className="section-content">
            <h1>Blog</h1>
          </div>
        </div>
      </section>

      <section className="flex align-items-center">
        <div className="container">
          <div className="row justify-between align-top">
            <div id="archive" className="col-md-7">
              {[...grouped.entries()].map(([year, byMonth]) => (
                <div key={year}>
                  <h4 className="sticky">{year}</h4>
                  {[...byMonth.entries()].map(([month, items]) => (
                    <div key={month}>
                      <h4>{month}</h4>
                      <ul className="list-wrapper">
                        {items.map((post) => (
                          <li key={post.slug}>
                            <Link className="list-item" to={`/blog/${post.slug}`}>
                              <div className="date">{formatDate(post.date)}</div>
                              <div className="title">{post.title}</div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="subscribe-form col-md-4 sticky" id="mc-embedded-subscribe-form">
              <h6>Obuna Bo'ling</h6>
              <p>
                Yangi maqolalarimni <a href="https://t.me/akbarali_hah">@akbarali_hah</a> telegram kanalimda
                topishingiz mumkin.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
