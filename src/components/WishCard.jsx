import { useState } from 'react'
export function Photo({w}){
  const [bad,setBad]=useState(false)
  return bad?<span className="missing">{w.letter}</span>:<img loading="lazy" src={import.meta.env.BASE_URL+w.photo} alt={`Tanmayta, for the wish ${w.title}`} style={{objectPosition:w.pos}} onError={()=>setBad(true)}/>
}
const tilt=e=>{if(e.pointerType!=='mouse')return;const el=e.currentTarget,r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
  el.style.setProperty('--rx',(.5-y)*14+'deg');el.style.setProperty('--ry',(x-.5)*14+'deg');el.style.setProperty('--gx',x*100+'%');el.style.setProperty('--gy',y*100+'%')}
const flat=e=>{e.currentTarget.style.setProperty('--rx','0deg');e.currentTarget.style.setProperty('--ry','0deg')}
export default function WishCard({w,done,onOpen,style}){
  return <button className={'card'+(done?' done':'')} style={{'--h':w.hue,...style}} onClick={onOpen} onPointerMove={tilt} onPointerLeave={flat} aria-label={`Open the ${w.letter} wish${done?', already opened':''}`}>
    <span className="card-photo"><Photo w={w}/></span>
    <span className="letter-badge big">{w.letter}</span>
    <span className="card-caption"><span className="hint">{done?w.title:'Open me'}</span></span>
  </button>
}
