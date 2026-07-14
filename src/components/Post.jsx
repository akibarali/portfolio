import { useParams, Link } from 'react-router-dom'
import { posts } from '../data/posts.js'

export default function Post() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)

  return (
    <section className="article-wrapper">
      <div className="container">
        <article>
          <div className="article-header">
            <h1 className="title">{post ? post.title : 'Maqola topilmadi'}</h1>
          </div>
          <p>Bu maqola matni hali yozilmagan. Matnni shu yerga qo'shishingiz mumkin.</p>
          <p>
            <Link to="/blog">&larr; Blogga qaytish</Link>
          </p>
        </article>
      </div>
    </section>
  )
}
