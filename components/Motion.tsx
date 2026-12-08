"use client";
import {useEffect} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
export default function Motion(){useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const media=gsap.matchMedia();media.add("(prefers-reduced-motion: no-preference)",()=>{
gsap.from(".intro",{y:14,opacity:0,duration:.7,delay:.15});
gsap.utils.toArray<HTMLElement>(".reveal").forEach(el=>gsap.from(el,{y:14,clipPath:"inset(0 0 85% 0)",duration:.55,scrollTrigger:{trigger:el,start:"top 96%"}}));
for(const el of document.querySelectorAll<HTMLElement>("[data-value]")){const counter={value:0};gsap.to(counter,{value:Number(el.dataset.value),duration:.8,onUpdate:()=>{el.textContent=String(Math.round(counter.value))},scrollTrigger:{trigger:el,start:"top 95%"}})}
for(const line of document.querySelectorAll(".trace"))gsap.fromTo(line,{scaleY:0},{scaleY:1,transformOrigin:"top",ease:"none",scrollTrigger:{trigger:line,start:"top 85%",end:"bottom 60%",scrub:true}});
});return ()=>media.revert()},[]);return null}

