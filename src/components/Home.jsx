import {useEffect, useRef} from 'react'
import {gsap} from 'gsap'

export default function Home() {
    const sectionRef = useRef(null)

    useEffect(() => {
        const items = sectionRef.current.querySelectorAll('.anim-item')
        gsap.fromTo(
            items,
            {y: 15, opacity: 0},
            {
                y: 0,
                opacity: 1,
                duration: 0.85,
                delay: 0.3,
                ease: 'power4.out',
                stagger: 0.2,
            },
        )
    }, [])

    return (
        <section id="home" className="flex align-items-center" ref={sectionRef}>
            <div className="container">
                <div className="row justify-between">
                    <div className="col-xl-8 col-lg-10 col-12 stagger-animation">
                        <div className="about flex align-items-center">
                            <img
                                className="anim-item profile-picture align-self-start"
                                src="https://avatars.githubusercontent.com/u/119646387?v=4"
                                alt="Akbarali"
                            />
                            <div className="about-detail anim-item">
                                <h1 className="title">Akbarali Salohiddinov</h1>
                                <h3 className="desc">Software Engineer</h3>
                                <div className="social-links flex align-items-center">
                                    <a className="icon-youtube" target="_blank"
                                       href="https://www.youtube.com/@jessepinkman8060"
                                       rel="noreferrer">
                                        <img src="/assets/images/icons/youtube.svg" width="26" alt="YouTube" />
                                    </a>
                                    <a className="icon-github"
                                       target="_blank"
                                       href="https://github.com/akbaralihah"
                                       rel="noreferrer">
                                    </a>
                                    <a className="icon-linkedin"
                                       target="_blank"
                                       href="https://www.linkedin.com/in/akbaralihah"
                                       rel="noreferrer"
                                    >
                                        <img src="/assets/images/icons/linkedin.svg" width="22" alt="LinkedIn" />
                                    </a>
                                    <a className="icon-telegram"
                                       target="_blank"
                                       href="https://t.me/akbaralihah"
                                       rel="noreferrer">
                                        <img src="/assets/images/icons/telegram.svg" width="22"
                                                             alt="Telegram" />
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="detail">
                            <p className="size-big anim-item">I came from a small town far away</p>
                            <div className="btns-wrapper anim-item">
                                <a href="/blog/" className="btn btn-primary">
                                    Read Blog
                                </a>
                                <a href="/about/" className="btn btn-secondary">
                                    About Me
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
