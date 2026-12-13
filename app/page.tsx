"use client";
import { useState } from "react";
import ThemeSwitch from "./theme-switch";
import InquiryForm from "./inquiry-form";
import { projects } from "./projects";

function Logo(){
 return <a className="brand" href="#top"><img width="366" height="116" src="/mcginley.svg" alt="McGinley Web Design"/></a>
}
const stories = [
  "A diner can browse the menu or call in an order straight from the first screen.",
  "Visitors get a feel for the salon before they walk in, with a call button right below the introduction.",
  "Someone looking for a coach can compare packages, read training advice and try the fitness tools.",
  "An organized collection of essays gives new readers a starting point and helps regulars find a specific topic."
];
const services = [
 ["Custom websites","We’ll start with the question your customers ask most. For a contractor, that might be whether you serve their town. For a salon, it might be how to book. I’ll build the site around those decisions, from the first screen to the final tap."],
 ["Website redesigns","Send me your current site and tell me where people get stuck. I’ll map out what to keep, simplify the navigation and rebuild the pages so they’re easy to use on a phone."],
 ["Ongoing support","New services, seasonal menus or a change of hours? I can handle updates after launch so your customers always see the right information."]
];
export default function Home(){
 const [open,setOpen]=useState(false);
 return <div id="top" onKeyDown={e=>{if(e.key==="Escape")setOpen(false)}}>
 <header className="wrap" onClick={e=>{if((e.target as Element).closest('a'))setOpen(false)}}>
 <Logo/>
 <nav id="navigation" className={open?'open':''}><a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a><a className="mobile-contact" href="#contact">Let’s talk</a></nav>
 <ThemeSwitch/>
 <a className="button dark" href="#contact">Let’s talk</a>
 <button className="menu" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}><span/><span/></button>
 </header>
 <main>
 <section className="hero wrap">
 <div>
 <div className="label"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12H22"/></svg> Web design in Oxford, PA</div>
 <h1>Small business.<br/><em>Big impression.</em></h1>
 <p>I build custom websites that help small businesses stand out and turn more visitors into customers.</p>
 <div className="actions"><a href="#work" className="button primary">See my work</a><a className="button outline" href="#contact">Start a project</a></div>
 </div>
 <div className="studio-art"><img src="/studio.webp" srcSet="/studio-mobile.webp 960w, /studio.webp 1672w" sizes="(max-width: 760px) 104vw, (min-width: 1500px) 818px, 55vw" alt="Illustration of Matt designing a website for desktop and mobile" fetchPriority="high" width="1672" height="941"/><img className="day-art" src="/day.webp" srcSet="/day-mobile.webp 960w, /day.webp 1672w" sizes="(max-width: 760px) 104vw, (min-width: 1500px) 818px, 55vw" alt="" fetchPriority="low" width="1672" height="941"/></div>
 </section>
 <div className="strip" aria-hidden="true"><div>{Array.from({length:4},(_,i)=><div key={i}>{['Custom design','Mobile-first','Development','Redesigns','Site care'].map(t=><span key={t}>{t}</span>)}</div>)}</div></div>
 <section className="wrap block" id="work">
 <h2>Selected <em>work</em></h2>
 <div className="grid">{projects.map((p,i)=><article key={p.title}>
 <a className="scene" aria-label={'Open '+p.title} href={p.href}><img loading="lazy" src={p.image} alt={p.alt}/></a>
 <div className="meta">{p.category}</div>
 <h3><a href={p.href}>{p.title}</a></h3><p>{stories[i]}</p>
 <a className="line" aria-label={(i<2?"Explore concept for ":"Visit website for ")+p.title} href={p.href}>{i<2?'Explore concept':'Visit website'}</a>
 </article>)}</div>
 </section>
 <section className="wrap split block" id="services"><h2>How I <em>help</em></h2><div>{services.map(([name,body],i)=><details key={name} open={i===0}><summary>{name}</summary><p>{body}</p></details>)}</div></section>
 <section id="about" className="wrap split block"><div className="portrait"><img loading="lazy" src="/matt-mcginley.jpg" alt="Matt McGinley"/></div><div><h2>Hi, I’m <em>Matt.</em></h2><p>I’m a web designer and personal trainer in Oxford, Pennsylvania. Building my own coaching site taught me how much people want to know before they reach out. What’s included? What does it cost? Who will I be working with?</p><p>For your website, that last one’s easy. You’ll work directly with me, from our first conversation through launch.</p><a className="line" href="#contact">Tell me about your business</a></div></section>
 <div className="blue"><section className="wrap split block" id="contact"><div><h2>Let’s <em>talk.</em></h2><p>What would you like more customers to do on your site? Tell me a little about your business and I’ll get back to you with ideas and a quote.</p><a href="mailto:matthewmcginley@live.com">matthewmcginley@live.com</a><a href="tel:+14846432219">484-643-2219</a></div><InquiryForm/></section></div>
 </main><footer className="wrap"><Logo/><a href="#top">Back to top</a></footer></div>
}
