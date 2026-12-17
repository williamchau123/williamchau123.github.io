import {useState} from 'react'

export function Coast(){
 const [east,setEast]=useState(false)
 return <button className="coast" aria-label="Sail across the inlet" title="Sail across the inlet" onClick={()=>setEast(!east)}>
 <svg viewBox="0 0 570 500" aria-hidden="true" stroke="#19162c" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
 <defs>
  <clipPath id="shore"><circle cx="285" cy="250" r="215"/></clipPath>
  <path id="fir" d="M0 0L-17 42H-10L-26 73H-16L-36 110H36L16 73H26L10 42H17Z"/>
  <path id="star" d="M0 -21Q2 -2 16 0Q2 2 0 21Q-2 2 -16 0Q-2 -2 0 -21Z"/>
 </defs>
 <g clipPath="url(#shore)">
  <circle cx="285" cy="250" r="215" fill="var(--distant)"/>
  <circle cx="355" cy="161" r="66" fill="var(--sun,#ffcf65)"/>
  <path fill="#fffaf0" d="M73 150H238Q240 133 214 132C209 97 158 102 154 127Q129 120 122 139H73Z"/>
  <path fill="#9980d8" d="M30 301L128 201L158 219L248 122L311 207L348 180L440 283L506 236V340H30Z"/>
  <path fill="#fcf8ff" d="M183 192L248 122L303 196L265 177L254 199L230 168L211 190L208 179Z"/>
  <path fill="#67549c" d="M248 122L266 218L295 255L321 282L348 180L440 283L410 316H346L239 251L221 228L254 199L265 177L303 196Z" stroke="none"/>
  <path fill="#4c407e" d="M40 227Q158 226 302 319Q380 257 520 220V341H40Z"/>
  <path fill="var(--sea)" d="M40 318H520V480H40Z"/>
  <path stroke="var(--snow)" d="M135 337H213M232 337H263M333 347H448M290 426H360M204 411H255M311 391H424M175 379H211"/>
  <g style={{transform:east?'translateX(115px)':'translateX(0)'}} className="boat">
   <path fill="#fffaf0" d="M185 369L231 290V369ZM240 314L270 369H240Z"/>
   <path fill="#ffb074" d="M174 377H280L265 393H190Z"/>
  </g>
  <path fill="#19162c" d="M50 333Q118 323 174 397L213 478H30ZM352 472Q410 357 520 347V480Z"/>
  <g fill="#292342">
   <use href="#fir" transform="translate(112 195) scale(1.55)"/>
   <use href="#fir" transform="translate(157 270) scale(.85)"/>
   <use href="#fir" transform="translate(461 224) scale(1.4)"/>
   <use href="#fir" transform="translate(418 286) scale(.85)"/>
  </g>
 </g>
 <circle cx="285" cy="250" r="215" fill="none"/>
 <g className="stars" fill="#ffda69">
  <use href="#star" x="81" y="119"/>
  <use href="#star" x="500" y="341"/>
  <use href="#star" transform="translate(110 77) scale(.55)" fill="#c2afff"/>
 </g>
 <g transform="translate(454 67)" fill="#fffdf6" strokeWidth="3">
  <path d="M33 34Q42 12 67 5Q65 28 48 42" fill="#e7e2ff"/>
  <path d="M9 37L0 42L11 45Z" fill="#ffcf56"/>
  <path d="M9 40C9 29 23 24 31 35L39 37Q56 38 78 27L73 39L82 43L62 50Q31 72 18 47Q9 46 9 40Z"/>
  <path d="M33 46Q13 32 18 0Q26 10 39 14Q55 19 54 37"/>
  <circle cx="17" cy="37" r="2" fill="#19171e" stroke="none"/>
  <g fill="#a2d579" strokeWidth="2">
   <path d="M1 42Q9 55 3 76" fill="none"/>
   <path d="M5 62Q-8 60-9 49Q3 50 5 62ZM5 71Q6 59 18 58Q17 69 5 71Z"/>
  </g>
 </g>
 </svg></button>
}
