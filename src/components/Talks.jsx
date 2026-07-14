import { talks } from '../data/talks.js'

const MONTHS = [
  'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
  'Iyul', 'Avgust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr',
]

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return `${d.getDate()} ${MONTHS[d.getMonth()]}, ${d.getFullYear()}`
}

export default function Talks() {
  const sorted = [...talks].sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <>
      <section className="section-title">
        <div className="container">
          <div className="section-content">
            <h1>Talks</h1>
          </div>
        </div>
      </section>

      <section className="flex align-items-center">
        <div className="container">
          <div className="row justify-between align-top">
            <div id="archive" className="col-md-7">
              <ul className="list-wrapper talks">
                {sorted.map((talk) => (
                  <li key={talk.url}>
                    <div>
                      <img className="thumbnail" src={talk.thumbnail} width="150" alt={talk.title} />
                    </div>
                    <a className="list-item" href={talk.url} target="_blank" rel="noreferrer">
                      <div className="date">{formatDate(talk.date)}</div>
                      <div className="title">{talk.title}</div>
                      <div>&nbsp;</div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="subscribe-form col-md-4 sticky" id="mc-embedded-subscribe-form">
              <h6>Obuna Bo'ling</h6>
              <p>
                Yangi maruza va darslarimni <a href="https://t.me/akbarali_hah">@akbarali_hah</a> telegram kanalimda
                topishingiz mumkin.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
