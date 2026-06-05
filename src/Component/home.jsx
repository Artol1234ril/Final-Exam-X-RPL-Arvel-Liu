import { useEffect } from "react"
import gsap from "gsap"
import "../Styling/home.css"
import { GoArrowRight } from "react-icons/go";
export default function Home() {
    useEffect(() => {
        const tl = gsap.timeline()
        tl.fromTo(".home-title", { opacity: 0, y: 50, duration: 1 }, { opacity: 1, y: 0, duration: 1,ease:"expo.out" })
        tl.fromTo(".home-description", { opacity: 0, y: 50, duration: 1 }, { opacity: 1, y: 0, duration: 1,ease:"expo.out" }, "-=0.5")
        tl.fromTo(".home-form", { opacity: 0, y: 50, duration: 1 }, { opacity: 1, y: 0, duration: 1,ease:"expo.out" }, "-=0.5")
    })

    return (
        <div id="home" className="home-main-container">
                <div className="home-main">
                    <div className="home-nav">
                        <nav className="nav-container">
                            <div className="nav-logo">
                            <span className="nav-logo-main" >team</span><span className="nav-logo-sub">.</span>
                            </div>
                            <div className="nav-links">
                            <a className="nav-link" id="home-link" href="#product">Product</a>
                            <a className="nav-link" id="about-link" href="#blog">Blog</a>
                            <a className="nav-link" id="services-link" href="#support">support</a>
                            <a className="nav-link" id="contact-link" href="#login">Login</a>
                            <a className="nav-link" id="get-access-link" href="#access">Get Access</a>
                            </div>
                        </nav>
                    </div>

                    <div className="home-content">
                        <h1 className="home-title">Instant Colaboration<br/> for remote teams</h1>
                        <p className="home-description">All-in-one for your remote team to <br/>chat, collaborate and track project progress</p>
                        <form className="home-form">
<div className="input-wrapper">
        <input className="home-input" type="email" placeholder="Email" />
        <GoArrowRight className="input-icon" /> 
    </div>
                        <button type="submit" className="home-button">Get early access</button>
                        </form>
                    </div>
                </div>
        </div>
    )
}