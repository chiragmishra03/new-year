import { useEffect, useRef } from 'react'
const colors=['#d8b46a','#c3aee8','#f1dfbc','#fffaf2']
// one canvas for stars, cursor trail and bursts: window.dispatchEvent(new CustomEvent('burst',{detail:n}))
export default function Fireworks(){
  const ref=useRef()
  useEffect(()=>{
    const c=ref.current,x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches,small=innerWidth<700
    let w,h,id,p=[],stars=[]
    const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight;stars=Array.from({length:small?60:150},()=>({x:Math.random()*w,y:Math.random()*h,z:Math.random()}))}
    const add=(X,Y,n,s)=>{for(let i=0;i<n;i++){const a=Math.random()*7,v=Math.random()*s;p.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:colors[i%4]})}}
    const burst=e=>{if(still)return;for(let k=0;k<e.detail;k++)setTimeout(()=>add(w*(.15+Math.random()*.7),h*(.15+Math.random()*.4),small?45:90,6),k*350)}
    const move=e=>{if(!still&&e.pointerType==='mouse'&&p.length<700)add(e.clientX,e.clientY,1,.6)}
    const draw=t=>{x.clearRect(0,0,w,h)
      for(const s of stars){x.globalAlpha=.2+s.z*.5+(still?0:Math.sin(t/900+s.x)*.2);x.fillStyle='#fffaf2';x.fillRect(s.x,s.y,s.z*2,s.z*2);if(!still){s.y-=s.z*.12;if(s.y<0)s.y=h}}
      p=p.filter(q=>q.l>0)
      for(const q of p){x.globalAlpha=Math.max(q.l,0);x.strokeStyle=q.c;x.lineWidth=2;x.beginPath();x.moveTo(q.x,q.y);q.x+=q.vx;q.y+=q.vy;q.vy+=.05;q.vx*=.98;q.l-=.014;x.lineTo(q.x-q.vx*2,q.y-q.vy*2);x.stroke()}
      id=requestAnimationFrame(draw)}
    size();id=requestAnimationFrame(draw)
    addEventListener('resize',size);addEventListener('burst',burst);addEventListener('pointermove',move)
    return()=>{cancelAnimationFrame(id);removeEventListener('resize',size);removeEventListener('burst',burst);removeEventListener('pointermove',move)}
  },[])
  return <canvas ref={ref} className="sky" aria-hidden="true"/>
}
export const burst=n=>dispatchEvent(new CustomEvent('burst',{detail:n}))
