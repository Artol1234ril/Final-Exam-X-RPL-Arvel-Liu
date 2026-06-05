


import send from '../assets/send-2.png'
import web from "../assets/Web - Dashboard.png"
import mentor from '../assets/Mentors 3.png'
import task from "../assets/Task Today.png"
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaLongArrowAltRight } from 'react-icons/fa';
import "../Styling/Sect1.css"

gsap.registerPlugin(ScrollTrigger);

export default function Sect1() {
    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".sect1-main-container",
                start: "20% 50%",
                markers:true,
                toggleActions: "play none none none"
            }
        });

        tl.fromTo(".sect1-img.one", {  x:800 }, { x:0,opacity: 1, duration: 1, ease: "expo.out" }, "-=0.3")
          .fromTo(".sect1-img.two", {  x:800 }, { x:0,opacity: 1,  duration: 1, ease: "expo.out" }, "-=0.3")
          .fromTo(".sect1-img.three", {  x:800 }, { x:0,opacity: 1,  duration: 1, ease: "expo.out)" }, "-=0.3")
          .fromTo(".sect1-img.four", {  x:800 }, { x:0,opacity: 1,  duration: 1, ease: "expo.out" }, "-=0.3")

    }, []);
        

    return(
        <div id="about" className="sect1-main-container">
            <div className="sect1-main">
                <div className="sect1-content">
                    <h1 className="sect1-title">Chats for your distributed teams</h1>
                    <p className="sect1-description">Team combines the immediacy of real-time chat with an email threading model. With Team, you can catch up on important conversations while ignoring irrelevant ones.</p>
                    <a href="#sect2" className="sect1-button">Learn More <FaLongArrowAltRight className="icons-link"/></a>
                </div>

                <div className="sect1-image">                    
                    <img src={task} alt="Placeholder" className="sect1-img one"/>
                    <img src={web} alt="Placeholder" className="sect1-img two"/>
                    <img src={mentor} alt="Placeholder" className="sect1-img three"/>
                    <img src={send} alt="Placeholder" className="sect1-img four"/>

                </div>
            </div>
        </div>
    )
}