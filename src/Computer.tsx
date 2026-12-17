import {useEffect,useRef,useState} from 'react'

export function Computer(){
 const eyes=useRef<SVGGElement>(null)
 const [mood,setMood]=useState(0)
 useEffect(()=>{
  function look(e:PointerEvent){
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
   eyes.current?.setAttribute('transform',`translate(${14*(e.clientX/innerWidth-.5)} ${10*(e.clientY/innerHeight-.5)})`)
  }
  window.addEventListener('pointermove',look)
  return ()=>window.removeEventListener('pointermove',look)
 },[])
 return <button className="computer" aria-label="Change the computer’s expression" onClick={()=>setMood((mood+1)%3)}>
 <svg viewBox="0 0 570 500" aria-hidden="true" fill="#c2afff" stroke="#19171e" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
 <defs>
 <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" stroke="none" fill="#43316d"/></pattern>
 <path id="spark" d="M0 -26 Q3 -3 20 0 Q3 3 0 26 Q-3 3 -20 0 Q-3 -3 0 -26Z"/>
 </defs>
 <ellipse cx="292" cy="399" rx="235" ry="44" fill="#e5ddfc" stroke="none"/>
 <path fill="none" d="M397 306C555 345 380 369 488 385S541 462 437 429M162 317C-12 326 118 394 52 396S25 455 135 421"/>
 <g className="stars"><use href="#spark" x="65" y="151"/><use href="#spark" transform="translate(502 83) scale(1.25)" fill="#ffda69"/><use href="#spark" transform="translate(465 47) scale(.53)" fill="#19171e"/><use href="#spark" transform="translate(515 266) scale(.65)"/></g>
 <path d="M95 87L192 44Q202 40 220 42L438 68Q461 70 461 94V304Q461 320 446 328L360 375Z" fill="#e3daff"/>
 <path d="M352 123L453 77Q461 81 461 99V304Q461 320 446 328L350 379Z" fill="#9274dc"/>
 <path d="M352 123L453 77V320L350 379Z" fill="url(#dots)" stroke="none"/>
 {Array.from({length:9},(_,i)=><path key={i} d={`M${382+i*7} ${167-i*3.4}v49`} />)}
 <g transform="matrix(1 .122 0 1 85 82)">
 <rect width="282" height="268" rx="23"/>
 <rect x="20" y="21" width="242" height="181" rx="27" fill="#8064ba"/>
 <rect x="30" y="31" width="228" height="167" rx="25" fill="#201e29"/>
 <path d="M46 74Q45 48 65 48H87" stroke="#514e60" fill="none" strokeWidth="7"/>
 <g key={mood} className="face" stroke="#d4ff9d" strokeWidth="8" fill="none">
 <g ref={eyes}>{mood===2?<path d="M88 84l22 15-22 15m108-30-22 15 22 15"/>:<path strokeWidth="14" d={mood?'M99 86v24M175 100h22':'M99 86v24M186 86v24'}/>}</g>
 <path d={mood===2?'M127 139q15 38 30 0Z':'M117 136q25 32 51 0'}/>
 <path stroke="#ffadcb" d="M79 129h13m101 0h13"/>
 </g>
 <circle cx="36" cy="234" r="8" fill="#cbff90"/>
 <path d="M58 234h18M165 232h88" strokeWidth="8"/>
 </g>
 <g transform="matrix(1 .13 -.93 .53 133 359)">
 <rect y="18" width="285" height="104" rx="9" fill="#9374db"/>
 <rect width="285" height="104" rx="9" fill="#ded2ff"/>
 {Array.from({length:4},(_,r)=>Array.from({length:12},(_,c)=>r===3&&c>2&&c<9?null:<rect key={r*12+c} x={13+c*22} y={10+r*22} width={r===3&&c===2?150:18} height="17" rx="3" strokeWidth="2.6" fill={c===11&&r===2?'#ffdc70':'#faf7ee'}/>))}
 </g>
 <path d="M393 408Q417 384 444 400Q465 415 443 433Q420 453 386 437Q375 427 393 408Z"/>
 <path d="M388 414l59 8M432 396l-16 21"/>
 <path d="M68 56l15 15M100 39l5 19M42 91l22 5" fill="none" strokeWidth="6"/>
 </svg></button>
}
