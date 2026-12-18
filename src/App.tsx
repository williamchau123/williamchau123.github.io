import {Harbour, Lighting} from './Harbour'
import {ArrowDown, ArrowUpRight, Plus, MapPin, Mail} from 'lucide-react'
import {Coast} from './Coast'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/manrope'
import './portfolio.css'

const projects = [
 ['Regent College','Website redesign','I built the new Regent College site in Terminalfour, turning Figma designs into responsive components. I led the migration of over 300 pages and 4,000 digital assets.'],
 ['Signado','ASL recognition','I built a React interface that shows English text as MediaPipe recognizes ASL signs in real time. Signado took first place among 50 entries at DeerHacks 2023.'],
 ['ViaPlanner','Timetable generator','I wrote a TypeScript scheduling algorithm that fits classes around time constraints and avoids conflicts. The Vue and MongoDB app reached over 1,000 users at peak.']
]
export default function App(){
 return <>
 <header><a className="logo" href="#home" aria-label="WC. William Chau home">WC<span>.</span></a>
 <nav><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a>
 <a className="pill" href="/WilliamChau_Resume.pdf">Resume <ArrowUpRight size={18}/></a><Lighting/></nav></header>
 <main id="home">
 <section className="hero">
 <div><div className="intro"><span aria-hidden="true">👋</span> Hey, I’m</div>
 <h1>William<br/>Chau<span>.</span></h1>
 <p className="role">Full-Stack Web Developer</p>
 <div className="location"><MapPin size={18}/> Vancouver, BC, Canada</div>
 <div className="actions"><a className="pill primary" href="#work">View work <ArrowDown size={19}/></a><a className="pill" href="#contact">Get in touch <ArrowUpRight size={19}/></a></div></div>
 <Coast/><Harbour/>
 </section>
 <section id="work"><h2>Selected work<span>.</span></h2>
 {projects.map(([title,type,description],i)=><details key={title} open={i===0}>
 <summary><small>0{i+1}</small>{title}<em>{type}</em><Plus/></summary>
 <div className="project"><div><p>{description}</p>{!i&&<a href="https://www.regent-college.edu">Visit website ↗</a>}</div>
 {!i&&<img src={new URL('./assets/Regent.png',import.meta.url).href} alt="Regent College homepage"/>}</div>
 </details>)}</section>
 <section id="about"><h2>About me<span>.</span></h2>
 <p>I’m a full-stack web developer based in Vancouver with over three years of experience designing, building, and maintaining websites and web applications.</p>
 <p>I work with JavaScript, React, and Node.js to build everything from custom interface components to backend APIs. I also migrate sites between content management systems and make sure layouts work well across screen sizes. I use AI tools to speed up repetitive development tasks.</p>
 <h3>Regent College · Web Developer</h3>September 2024 – Present
 <h3>Oracle · Software Developer</h3>May 2021 – April 2022
 </section>
 <section id="contact"><h2>Get in touch<span>.</span></h2>
 <a href="mailto:william.chau715@gmail.com"><Mail/>william.chau715@gmail.com</a>
 <footer><a href="https://github.com/williamchau123">GitHub ↗</a><a href="https://www.linkedin.com/in/william-chau-798b44193/">LinkedIn ↗</a><a href="#home">Back to top ↑</a></footer></section>
 </main></>
}
