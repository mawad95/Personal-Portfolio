import { useEffect, useRef } from "react";

export default function Background(){
 const ref=useRef(null);
 useEffect(()=>{
  const c=ref.current,x=c.getContext("2d");let w,h,raf,m={x:-999,y:-999};
  const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight};size();
  const N=innerWidth<700?36:80;
  const P=Array.from({length:N},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}));
  const draw=()=>{x.clearRect(0,0,w,h);
   for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
    x.fillStyle="rgba(0,229,255,.8)";x.fillRect(p.x,p.y,1.8,1.8);}
   for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const a=P[i],b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);
    if(d<130){x.strokeStyle="rgba(139,92,246,"+(1-d/130)*.35+")";x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();}}
   for(const p of P){const d=Math.hypot(p.x-m.x,p.y-m.y);if(d<160){x.strokeStyle="rgba(0,229,255,"+(1-d/160)*.5+")";x.beginPath();x.moveTo(p.x,p.y);x.lineTo(m.x,m.y);x.stroke();}}
   if(!still)raf=requestAnimationFrame(draw)};
  draw();
  const mv=e=>{m={x:e.clientX,y:e.clientY}};
  addEventListener("resize",size);addEventListener("pointermove",mv);
  return()=>{cancelAnimationFrame(raf);removeEventListener("resize",size);removeEventListener("pointermove",mv)};
 },[]);
 return <canvas ref={ref} className="bg" aria-hidden="true" />;
}

export function useReveal(){
 useEffect(()=>{
  const els=document.querySelectorAll(".card,.stats>div,h2");
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
  els.forEach(e=>{e.classList.add("rv");io.observe(e)});
  return()=>io.disconnect();
 },[]);
}
