
import gsap from "gsap"
import sect3 from '../assets/sect3.png'
import ScrollTrigger from "gsap/ScrollTrigger.js"
import mentorsect3 from "../assets/Brian.png"
import bar from "../assets/progres.png"
import { useEffect } from "react"
gsap.registerPlugin(ScrollTrigger)
import '../Styling/sect3.css'
import { FaLongArrowAltRight } from "react-icons/fa";
export default function Sect3(){
useEffect(() => {
    const tl = gsap.timeline({
        scrollTrigger:{
                trigger: ".sect2-main-container",
                start: "100% 50%",
                markers: true,
                toggleActions: "play none none none"            
        }
    })
    tl.fromTo('.sect3-text-container',{opacity:0,x:-500},{opacity:1,x:0,ease:"expo.out"})
      .fromTo('.sect3-img-container',{opacity:0,x:500},{opacity:1,x:0,ease:"expo.out"})
      
}, [])    
    return(
        <div className="sect3-main-container">              
        <div className="sect3-text-container">
                <h1 className="sect3-head">
                    Choose how you want to work
                </h1>
                <p className="sect3-text">
In Team, you’ve got all the flexibility to work when, where and how it’s best for you. You can easily chat, send audio and video clips, or hop on a huddle to talk things out live.                </p>
                <a href='#a'className="sect3-link">
                    Learn more <FaLongArrowAltRight className="icons-link"/>
                </a>
            </div>          
            <div className="sect3-img-container">
                <img className="sect3-fid1" src={mentorsect3} alt="fid1" />
                <img className="sect3-fid2" src={bar} alt="fid2" />                
                <img className="sect3-img" src={sect3} alt="Sect2" />
            </div>


        </div>
    )
}