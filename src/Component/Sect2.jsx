import sect2 from "../assets/sect2.png"
import calender from "../assets/Calender.png"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger.js"
import { useEffect } from "react"

import { FaLongArrowAltRight } from "react-icons/fa";
import '../Styling/sect2.css'
gsap.registerPlugin(ScrollTrigger)
export default function Sect2(){
useEffect(() => {
    const tl = gsap.timeline({
        scrollTrigger:{
                trigger: ".sect2-main-container",
                start: "0% 50%",
                markers: true,
                toggleActions: "play none none none"            
        }
    })
    tl.fromTo('.sect2-img-container',{opacity:0,x:-500},{opacity:1,x:0,ease:"expo.out"})
      .fromTo('.sect2-text-container',{opacity:0,x:500},{opacity:1,x:0,ease:"expo.out"})
}, [])    
    return(
        <div className="sect2-main-container">            
            <div className="sect2-img-container">
                <img className="sect2-calender" src={calender} alt="Sect2" />
                <img className="sect2-img" src={sect2} alt="Sect2"/> 
            </div>
            <div className="sect2-text-container">
                <h1 className="sect2-head">
                    Chats for your distributed teams
                </h1>
                <p className="sect2-text">
                    Team combines the immediacy of real-time chat with an email threading model. With Team, you can catch up on important conversations while ignoring irrelevant ones.
                </p>
                <a href='#a'className="sect2-link">
                    Learn more <FaLongArrowAltRight className="icons-link"/>
                </a>
            </div>

        </div>
    )
}