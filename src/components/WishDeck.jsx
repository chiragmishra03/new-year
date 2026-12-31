import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import WishCard, { Photo } from './WishCard'
import { burst } from './Fireworks'
import { wishes } from '../data/wishes'
export default function WishDeck({done,onOpen}){
  const [i,set]=useState(null), [launching,setLaunching]=useState(false), close=useRef(), w=wishes[i]
  useEffect(()=>{if(i===null)return;const last=document.activeElement;close.current?.focus()
    const k=e=>{if(e.key==='Escape')set(null);if(e.key==='Tab'){e.preventDefault();close.current?.focus()}}
    addEventListener('keydown',k);return()=>{removeEventListener('keydown',k);last?.focus()}},[i])
  return <>
    <div className="deck">{wishes.map((w,n)=><WishCard key={n} w={w} done={done.includes(n)} style={{'--i':n}} onOpen={()=>{set(n);onOpen(n)}}/>)}</div>
    <AnimatePresence>{w&&<motion.div className="veil" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>set(null)}>
      {launching&&<span className="rocket" aria-hidden="true">🚀</span>}
      <motion.article role="dialog" aria-modal="true" aria-label={w.title} className="open" style={{'--h':w.hue}} initial={{rotateY:-180,scale:.5}} animate={{rotateY:0,scale:1}} transition={{type:'spring',damping:18,stiffness:80}} onClick={e=>e.stopPropagation()}>
        <div className="frame"><Photo w={w}/></div>
        <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.7}}><h2>{w.title}</h2><p>{w.text}</p>
          <button ref={close} className="btn accept-btn" onClick={()=>{setLaunching(true);burst(2);setTimeout(()=>{setLaunching(false);set(null)},1300)}}>I am accepting the wish</button></motion.div>
      </motion.article></motion.div>}</AnimatePresence>
  </>
}
