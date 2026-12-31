import { useState } from 'react'

const surprises = [
  ['🪩', 'Hasti raha kar, achi lagti hai.'],
  ['🧸', 'Face card toh chalta hai aapka.'],
  ['🛸', 'Ise dekhne ke baad fielding toh set nahi karogi na?'],
  ['🦋', 'Ab bas, “shutup” bolke meri bolti band kar dena.'],
  ['🌟', 'Offline hojaunga ise bhejne ke baad.'],
]

export default function SurpriseCharacters(){
  const [note,setNote]=useState(null), [visible,setVisible]=useState(1), [hidden,setHidden]=useState(false)
  const choose=(character,message,index)=>{
    setNote({character,message})
    if(index===surprises.length-1)setHidden(true)
    else setVisible(index+2)
  }
  return <>
    {!hidden&&<div className="surprise-characters" aria-label="Little surprises">
      {surprises.slice(0,visible).map(([character,message],i)=><button key={message} className={`surprise-character character-${i+1}`} onClick={()=>choose(character,message,i)} aria-label="Mujhe click karo">
        <span className="character-face">{character}</span><span className="character-hint">{i+1} · Click me pleasseeeeee</span>
      </button>)}
    </div>}
    {note&&<div className="surprise-note" onClick={()=>setNote(null)}>
      <div className="surprise-note-box" role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()}>
        <span className="note-character">{note.character}</span><p>{note.message}</p>
      </div>
    </div>}
  </>
}
