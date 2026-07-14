import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Home from './components/Home.jsx'
import Blog from './components/Blog.jsx'
import Talks from './components/Talks.jsx'
import Post from './components/Post.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
    return (
        <>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<Post />} />
                <Route path="/talks" element={<Talks />} />
            </Routes>
            <Footer />
        </>
    )
}
