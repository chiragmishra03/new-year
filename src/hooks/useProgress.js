import { useEffect, useState } from 'react'
export function useProgress(){
  const [done,set]=useState([])
  return {done, open:i=>set(d=>d.includes(i)?d:[...d,i]), reset:()=>set([])}
}
