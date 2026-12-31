import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Fireworks, { burst } from './components/Fireworks'
import WishDeck from './components/WishDeck'
import FinalMessage from './components/FinalMessage'
import { useAudio } from './hooks/useAudio'
import { useProgress } from './hooks/useProgress'
import { wishes } from './data/wishes'
import SurpriseCharacters from './components/SurpriseCharacters'
export default function App(){
  const [inside,set]=useState(false), [unlocked,setUnlocked]=useState(false), [password,setPassword]=useState(''), [error,setError]=useState(''), [welcome,setWelcome]=useState(false), audio=useAudio(), {done,open,reset}=useProgress(), all=done.length===8
  useEffect(()=>{if(all&&inside){const t=setTimeout(()=>{burst(6);audio.chime(true)},600);return()=>clearTimeout(t)}},[all,inside])
  const onOpen=i=>{open(i);burst(1);audio.chime()}
  const checkPassword=e=>{e.preventDefault();if(password==='0510'){setError('');setWelcome(true)}else setError("It's not for you")}
  return <main style={{'--glow':done.length/8}}>
    <Fireworks/>
    {!unlocked&&<div className="password-gate">
      <form className="password-box" onSubmit={checkPassword}>
        <h2>A little surprise awaits</h2><p>Enter the password to continue.</p>
        <input autoFocus type="password" inputMode="numeric" value={password} onChange={e=>{setPassword(e.target.value);setError('')}} placeholder="Password" aria-label="Password"/>
        <button className="btn" type="submit">Enter</button>
        {error&&<p className="password-error" role="alert">{error}</p>}
      </form>
    </div>}
    {welcome&&<div className="password-gate"><div className="password-box welcome-box"><h2>You were expected here ✨</h2><p>Here is a small New Year wish, please go ahead.</p><button className="btn" onClick={()=>{setWelcome(false);setUnlocked(true)}}>Go ahead</button></div></div>}
    <div className={!unlocked?'site-hidden':''}><AnimatePresence mode="wait">{!inside?
      <motion.section key="intro" className="intro" exit={{opacity:0,scale:2.2}} transition={{duration:1}}>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{duration:1.5}}>Before the year begins...</motion.p>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.4,duration:1}}>There are 8 letters I'd like to make a wish for.</motion.p>
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:4}}>
          <p>Because a paragraph or message was not enough, hehe, aur yeh toh bare minimum hai jiiii. Hope it makes you smile.</p>
          <button className="btn" onClick={()=>{audio.start();set(true);scrollTo(0,0)}}>Please start accepting the wishes →</button>
        </motion.div>
      </motion.section>:
      <motion.div key="main" initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} transition={{duration:1}}>
        <header><h2 className="year-heading">HAPPY 2027</h2><p aria-live="polite">{done.length} / 8 completed</p>
          <div className="dots">{wishes.map((w,i)=><span key={i} className={done.includes(i)?'lit':''}>{w.letter}</span>)}</div>
          <p className="name-note">(Kyuki tera name hi itna unique aur crazy hai ki ise hi wish ka baseline banaliya, hehe)</p>
        </header>
        <WishDeck done={done} onOpen={onOpen}/>
        {all?<FinalMessage onReplay={()=>{reset();set(false);scrollTo(0,0)}}/>:<p className="locked">A note is waiting. It opens after all eight wishes.</p>}
        <footer>because wtf is non chalant, crazy kardengeeeee 😂🤍</footer>
      </motion.div>}</AnimatePresence>{unlocked&&all&&<SurpriseCharacters/>}</div>
  </main>
}
