import {useEffect, useState} from 'react'
import {Link} from 'react-router-dom'

export default function Header() {
    const [showBg, setShowBg] = useState(false)
    const [showNav, setShowNav] = useState(false)

    useEffect(() => {
        function handleScroll() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop
            setShowBg(scrollTop > 0)
        }

        handleScroll()
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const headerClass = [
        'header--title',
        'flex',
        'align-items-center',
        showBg ? 'show-bg' : '',
        showNav ? 'show-nav' : '',
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <header className={headerClass}>
            <div className="container">
                <div className="align-items-center flex">
                    <div className="logo-wrapper">
                        <Link className="logo" to="/">
                            Akbarali's Blog
                        </Link>
                    </div>
                    <ul className="nav align-items-center">
                        <li>
                            <Link className="list-item" to="/blog" onClick={() => setShowNav(false)}>
                                Blog
                            </Link>
                        </li>
                        <li>
                            <Link className="list-item" to="/talks" onClick={() => setShowNav(false)}>
                                Talks
                            </Link>
                        </li>
                        <li>
                            <a className="list-item" href="https://t.me/akbarali_hah" target="_blank"
                               rel="noreferrer">
                                Channel
                            </a>
                        </li>
                    </ul>
                    <div className="burger-menu" onClick={() => setShowNav((v) => !v)}>

                        <div className="bar bar--top"></div>
                        <div className="bar bar--middle"></div>
                        <div className="bar bar--bottom"></div>
                    </div>
                </div>
            </div>
        </header>
    )
}
