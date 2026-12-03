"use client";
import { useRef, useState } from "react";
import InquiryForm from "./inquiry-form";
import { projects } from "./projects";

function Wordmark(){
 return <a className="wordmark" href="#top" aria-label="McGinley Web Design home">
  <svg className="brand-mark" viewBox="0 0 360 194" aria-hidden="true"><use href="/mcg-mark.svg#mcg-mark"/></svg>
  <span className="brand-type">McGinley <small>WEB DESIGN</small></span>
 </a>;
}

export default function Home(){
 const [night,setNight]=useState(false);const [selected,setSelected]=useState(0);const [tidy,setTidy]=useState(false);const dialog=useRef<HTMLDialogElement>(null);const project=projects[selected];
 function openProject(i:number){setSelected(i);dialog.current?.showModal();}
 return <main className={night?'studio night':'studio'} id="top">
 <a className="skip" href="#work">Skip to projects</a>
 <nav className="navigation" aria-label="Main navigation"><Wordmark/><div className="nav-right"><a href="#about">Meet Matt</a><a className="nav-contact" href="#contact">Let’s talk <span>↗</span></a></div></nav>
 <section className="room" aria-label="Matt’s creative studio">
 <div className="sunlight" aria-hidden="true"/><div className="window" aria-hidden="true"><i/><i/><i/><i/></div>
 <header className="welcome"><div className="eyebrow"><span/> INDEPENDENT WEB DESIGNER · OXFORD, PA</div><h1>Good websites<br/>have <em>personality.</em><svg viewBox="0 0 390 20" aria-hidden="true"><path d="M5 13 Q180 -3 382 9 M80 18 Q250 2 360 14"/></svg></h1><p>Welcome to my little corner of the internet.<br/>I’m Matt. I build websites worth exploring.</p></header>
 <button type="button" className="light-switch" onClick={()=>setNight(value=>!value)} aria-pressed={!night} aria-label="Studio lights"><span className="switch-rocker" aria-hidden="true"/><span>Lights {night?"Off":"On"}</span></button>
 <div className="board-wrap" id="work"><div className="board-label"><span>THE PROJECT WALL</span><span>04 SELECTED WORKS</span></div><div className={'board '+(tidy?'tidy':'')}>
 <div className="board-top"><h2>A few things I’ve made.</h2><button onClick={()=>setTidy(!tidy)} aria-pressed={tidy}>{tidy?'↝ Make a little mess':'⌗ Tidy the board'}</button></div>
 <div className="pinned-projects">{projects.map((p,i)=><button key={p.number} className={'paper paper-'+i} onClick={()=>openProject(i)} aria-label={'Explore '+p.title}><span className="tape" aria-hidden="true"/><span className="paper-number">{p.number} / WEB DESIGN</span><div className="screenshot"><img src={p.image} alt={p.alt}/></div><span className="paper-caption"><span>{p.title}</span><b>↗</b></span><span className="paper-category">{p.category}</span></button>)}</div>
 <div className="board-bottom"><span className="handwritten">Pick a project to explore.</span><a className="sticky" href="#contact">Your website<br/>could be next.<span>Let’s make it happen ↗</span></a><span className="doodle" aria-hidden="true">✳</span></div>
 </div><div className="ledge" aria-hidden="true"><span className="marker"/><span className="eraser"/></div></div>
 <div className="room-footer"><span>BUILT WITH CURIOSITY. AND A LITTLE CHARACTER.</span><a href="#about">Pull up a chair ↓</a></div>
 </section>
 <section className="desk-section" id="about"><div className="desk-top"/><div className="about-layout"><div className="portrait-paper"><span className="tape"/><img src="/matt-mcginley.jpg" alt="Matt McGinley"/><span className="handwritten">Hey, I’m Matt. ✌</span></div><div className="about-copy"><span className="eyebrow">THE PERSON BEHIND THE PIXELS</span><h2>Small-town roots.<br/><em>Big website energy.</em></h2><p>I’m Matt, a web designer based near Oxford, Pennsylvania. I’ve always loved technology and video games, but it was digging into how Bitcoin and Ethereum work that got me into coding. Now I build websites for small businesses and individuals, working directly with you to make a site that feels like yours.</p><p>Away from my desk, I’m a personal trainer. I love lifting, following the markets, and cheering for the Philadelphia Eagles.</p><div className="about-tags"><span>Design-minded</span><span>Mobile-first</span><span>Locally rooted</span></div></div></div>
 <div className="notebook" id="services"><div className="notebook-title"><span className="eyebrow">A LITTLE OF WHAT I DO</span><h2>From “what if”<br/> to <em>“it’s live.”</em></h2><span className="handwritten">Thoughtfully built, start to finish.</span></div><div className="services"><article><b>01</b><div><h3>A fresh start</h3><p>A custom website shaped around your business, your customers, and your personality.</p></div></article><article><b>02</b><div><h3>A new chapter</h3><p>A redesign that makes your existing site clearer, more memorable, and better on phones.</p></div></article><article><b>03</b><div><h3>A helping hand</h3><p>Ongoing care for the photos, services, hours, and details that change as you grow.</p></div></article></div></div>
 <div className="process"><span>OUR GAME PLAN</span><p>Get to know you <b>→</b> Find your look <b>→</b> Build it together <b>→</b> Put it out there</p></div></section>
 <section className="contact-section" id="contact"><div className="contact-copy"><span className="eyebrow">ONE GOOD IDEA STARTS A CONVERSATION</span><h2>Let’s put <em>your<br/>business</em> on the wall.</h2><p>Have a new idea, an old website, or no idea where to start? Tell me a little about it.</p><a href="mailto:matthewmcginley@live.com">matthewmcginley@live.com ↗</a><a href="tel:+14846432219">484-643-2219</a><span className="handwritten">Your next chapter starts here. ↗</span></div><InquiryForm/></section>
 <footer><Wordmark/><span>Made with personality in Pennsylvania.</span><a href="#top">Back to the studio ↑</a></footer>
 <nav className="mobile-dock" aria-label="Studio navigation"><a href="#work">▦ <span>The work</span></a><a href="#about">☺ <span>Meet Matt</span></a><a href="#contact">↗ <span>Let’s talk</span></a></nav>
 <dialog ref={dialog} aria-label="Project details" className="project-dialog" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}><div className="dialog-inner"><button className="close" onClick={()=>dialog.current?.close()} aria-label="Close project">✕</button><div className="dialog-image"><img src={project.image} alt={project.alt}/></div><div className="dialog-copy"><span className="eyebrow">PROJECT {project.number} · {project.category}</span><h2>{project.title}</h2><p>{project.description}</p><div className="about-tags">{project.tags.map(t=><span key={t}>{t}</span>)}</div><a className="button primary" href={project.href} target="_blank" rel="noreferrer">Explore the website ↗</a><div className="project-pagination"><button onClick={()=>setSelected((selected+3)%4)}>← Previous</button><span>{selected+1} / 4</span><button onClick={()=>setSelected((selected+1)%4)}>Next →</button></div></div></div></dialog>
 </main>
}
