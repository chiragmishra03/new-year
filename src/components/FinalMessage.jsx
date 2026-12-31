import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { note, wishes } from '../data/wishes'
import { Photo } from './WishCard'
export default function FinalMessage({onReplay}){
  const [n,set]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches?note.length:0)
  useEffect(()=>{const t=setInterval(()=>set(v=>{if(v>=note.length){clearInterval(t);return v}return v+1}),32);return()=>clearInterval(t)},[])
  return <section className="final" id="note">
    <h1 className="final-greeting">HAPPY NEW YEAR TANMAYTA</h1>
    <h2>Eight letters. Eight wishes. One beautiful year ahead.</h2>
    <div className="strip">{wishes.map((w,i)=><div className="frame" key={i}><Photo w={w}/></div>)}</div>
    <div className="letter" onClick={()=>set(note.length)}><p aria-hidden="true">{note.slice(0,n)}</p><p className="sr">{note}</p>
      {n>=note.length&&<p className="sign">With lots of good wishes,<br/>For your 2027.</p>}</div>
    <button className="btn replay-btn" onClick={onReplay}>dobara dekhungi, yeh toh crazy hai yr 😭</button>
  </section>
}
