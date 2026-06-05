
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger.js"
import { useEffect } from "react"
import sect4 from "../assets/sect4.png"
gsap.registerPlugin(ScrollTrigger)
import '../Styling/sect4.css'
import { FaLongArrowAltRight } from "react-icons/fa";
import fid3 from "../assets/sect4-fid1.png"
import fid4 from "../assets/sect4-fid2.png"

export default function Sect4(){
useEffect(() => {
    const tl = gsap.timeline({
        scrollTrigger:{
                trigger: ".sect4-main-container",
                start: "0% 50%",
                markers: true,
                toggleActions: "play none none none"            
        }
    })
    tl.fromTo('.sect4-img-container',{opacity:0,x:-500},{opacity:1,x:0,ease:"expo.out"})
      .fromTo('.sect4-text-container',{opacity:0,x:500},{opacity:1,x:0,ease:"expo.out"})
}, [])    
    return(
        <div className="sect4-main-container">            
            <div className="sect4-img-container">
                <img className="sect4-img" src={sect4} alt="Sect2" />
                <img className="sect4-fid3"src={fid3} alt="fid3" />
                <img className="sect4-fid4" src={fid4} alt="fid4" />
            </div>
            <div className="sect4-text-container">
                <h1 className="sect4-head">
                    Chats for your distributed teams
                </h1>
                <p className="sect4-text">
                    Team combines the immediacy of real-time chat with an email threading model. With Team, you can catch up on important conversations while ignoring irrelevant ones.
                </p>
                <a href='#a'className="sect4-link">
                    Learn more <FaLongArrowAltRight className="icons-link"/>
                </a>
            </div>

        </div>
    )
}