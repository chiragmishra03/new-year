import { useRef, useState } from 'react'
export function useAudio(){
  const music=useRef(), ctx=useRef(), timer=useRef()
  const [muted,setMuted]=useState(()=>{try{return sessionStorage.getItem('muted')==='1'}catch{return false}})
  const fade=to=>{const a=music.current;clearInterval(timer.current);if(to)a.play().catch(()=>{})
    timer.current=setInterval(()=>{a.volume=Math.max(0,Math.min(1,a.volume+(to>a.volume?.02:-.02)));if(Math.abs(a.volume-to)<.025){clearInterval(timer.current);if(!to)a.pause()}},60)}
  const start=()=>{ctx.current??=new AudioContext()
    if(!music.current){music.current=new Audio(import.meta.env.BASE_URL+'assets/music/theme.mp3');music.current.loop=true;music.current.volume=0}
    if(!muted)fade(.45)}
  const toggle=()=>{const m=!muted;setMuted(m);try{sessionStorage.setItem('muted',m?'1':'0')}catch{};if(music.current)fade(m?0:.45)}
  // synthesised chime, so no effect files are needed
  const chime=(big)=>{const c=ctx.current;if(!c||muted)return
    ;(big?[523,659,784,1047,1319]:[784,1175,1568]).forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*.11
      o.frequency.value=f;g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+1.2);o.connect(g).connect(c.destination);o.start(t);o.stop(t+1.3)})}
  return {muted,start,toggle,chime}
}
