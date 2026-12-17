import {useState} from 'react'
import {Moon, Sun} from 'lucide-react'

export function Lighting(){
 const [night,setNight]=useState(false)
 return <button className="lighting" aria-label="Night mode" aria-pressed={night}
  title={night?'Switch to daylight':'Switch to night'}
  onClick={()=>{
   document.documentElement.dataset.sky=night?'day':'night'
   setNight(!night)
  }}>
  {night?<Sun/>:<Moon/>}
 </button>
}

function mountains(heights:number[]){
 return heights.map((y,i)=>'H'+i*10+'V'+y).join('')
}
const peaks=[37,33,27,22,29,36,42,46,43,38,32,26,21,16,10,17,24,31,36,41,46,49,44,39,34,40,45,52,56,59,54,48,44,39,35,40,46,51,56,59,54,49,45,40,35,30,24,20,28,34,40,45,50,55,58,60,62,63,60,57,53,46,42,38,34,28,23,18,12,18,24,29,35,39,34,29,24,18,12,8]
const towers=Array.from({length:80},(_,i)=>{
 const height=5+i*47%17+Math.round(23*Math.exp(-((i-55)**2)/38))
 return <g key={i} transform={'translate('+i*10+' '+(86-height)+')'}>
  <rect x="2" y="-2" width="6" height="3"/>
  <rect width="11" height={height}/>
  <rect width="2" height={height} fill="var(--ridge)"/>
  {Array.from({length:Math.floor(height/4)},(_,row)=>
   <path key={row} d={'M3 '+(2+row*4)+'h7'} stroke="var(--window)" strokeDasharray="2 2" opacity={(i+row*7)%3?.36:1}/>)}
 </g>
})

export function Harbour(){
 return <svg className="harbour" aria-hidden="true" viewBox="0 0 800 110" preserveAspectRatio="xMidYMax slice" shapeRendering="crispEdges">
 <path fill="var(--distant)" d={'M0 90'+mountains(peaks)+'H800V90Z'}/>
 <path fill="var(--snow)" d="M110 26H120V21H130V16H140V10H150V17H160V24H170V31H156V25H146V21H137V26H128V23H120V29H110ZM660 23H670V18H680V12H690V18H700V24H710V29H694V23H682V27H674V24H660Z"/>
 <path fill="var(--ridge)" d={'M0 90'+mountains(peaks.map((y,i)=>Math.round(y*.51+36+8*Math.sin(i*.47))))+'H800V90Z'}/>
 <g fill="var(--city)">{towers}
 <path d="M599 85V41H592V38H588V33H593V30H601V19H603V30H611V33H616V38H612V41H605V85Z"/>
 <path stroke="var(--window)" strokeWidth="2" strokeDasharray="3 1" d="M590 35h24"/>
 <path d="M0 84H800V90H0Z"/>
 </g>
 <path fill="var(--sea)" d="M0 88H800V110H0Z"/>
 {Array.from({length:100},(_,i)=><rect key={i} x={i*137%800} y={90+i*37%19} width={4+i*13%22} height="1" fill={i%4?'var(--snow)':'var(--city)'} opacity=".55"/>)}
 <g transform="translate(343 75)"><path fill="var(--snow)" d="M0 20L14 0V20ZM17 6L26 20H17Z"/><path fill="var(--city)" d="M-3 22H30L25 26H2Z"/></g>
 </svg>
}
