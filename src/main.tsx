import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BookOpen, CircleDot, Download, Github, GraduationCap, Instagram, Linkedin, MapPin, Menu, Moon, Printer, Sun, X, Youtube } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { research, governance, technical, vision, insights, experience, education, links, type Detail } from './data';
import './styles.css';

const navigation = [
  ['Bio','about'], ['Research','research'], ['Governance','governance'], ['Projects','technology'],
  ['Experience','experience'], ['Insights','insights'], ['Nalybecks Hairstyles','nalybecks-hairstyles'], ['Contact','contact']
];
const App = () => {
 const [theme,setTheme] = useState<'light'|'dark'>(()=>{try{return localStorage.getItem('rs-theme')==='dark'?'dark':'light'}catch{return 'light'}});
 const [menu,setMenu] = useState(false);
 const [detail,setDetail] = useState<Detail|null>(null);
 const [resume,setResume] = useState(false);
 const [active,setActive] = useState('about');
 const dialogRef=useRef<HTMLDialogElement>(null);
 const lastFocused=useRef<HTMLElement|null>(null);
 const reducedMotion=useReducedMotion();
 useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('rs-theme',theme)}catch{}},[theme]);
 useEffect(()=>{const id=window.location.hash.slice(1);if(!id)return;const frame=requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start',behavior:'instant'}));return()=>cancelAnimationFrame(frame)},[]);
 useEffect(()=>{
   const d=dialogRef.current;
   if(detail||resume){lastFocused.current=document.activeElement as HTMLElement;d?.showModal();document.body.style.overflow='hidden'}
   else {if(d?.open)d.close();document.body.style.overflow='';lastFocused.current?.focus()}
 },[detail,resume]);
 useEffect(()=>{
   const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)setActive(e.target.id)},{rootMargin:'-20% 0px -55% 0px'});
   navigation.forEach(([,id])=>{const el=document.getElementById(id);if(el)observer.observe(el)});
   return()=>observer.disconnect();
 },[]);
 const openDetail=(d:Detail)=>{setResume(false);setDetail(d)};
 const closeDialog=()=>{setDetail(null);setResume(false)};
 const openResume=()=>{setMenu(false);setDetail(null);setResume(true)};
 const Socials=({large=false}:{large?:boolean})=><div className={large?'social-list large':'social-list'}><a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19}/>{large&&'LinkedIn'}</a><a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19}/>{large&&'GitHub'}</a></div>;
 const SectionHead=({title,desc}:{label:string,title:string,desc?:string})=><div className="section-head"><h2>{title}</h2>{desc&&<p>{desc}</p>}</div>;
 const ProjectCard=({project}:{project:typeof research[number]|typeof governance[number]|typeof technical[number]})=><motion.button whileHover={reducedMotion?{}:{y:-3}} className="project-card" onClick={()=>openDetail(project)}><div className={'project-art '+project.theme}><project.icon size={25} strokeWidth={1.6}/></div><div className="project-content"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p>{'tags' in project&&<div className="tag-row">{project.tags.map(t=><span key={t}>{t}</span>)}</div>}{'status' in project&&<div className="project-status"><CircleDot size={14}/>{project.status}</div>}<span className="card-read">Explore project</span></div></motion.button>;
 return <>
  <a className="skip-link" href="#main">Skip to content</a>
  <header className="header">
    <div className="header-inner">
      <a className="wordmark" href="#home" onClick={()=>setMenu(false)} aria-label="Rebecca Ssesanga home"><span className="header-name">Rebecca Ssesanga<span>.</span></span></a>
      <nav aria-label="Main navigation" className={'nav '+(menu?'open':'')}>{navigation.map(([label,id])=><a className={active===id?'active':''} key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
      <div className="header-actions"><button className="icon-button theme-button" onClick={()=>setTheme(theme==='light'?'dark':'light')} aria-label={theme==='light'?'Switch to dark mode':'Switch to light mode'}>{theme==='light'?<Moon size={20}/>:<Sun size={20}/>}</button><button className="icon-button menu-toggle" onClick={()=>setMenu(!menu)} aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu}>{menu?<X/>:<Menu/>}</button></div>
    </div>
  </header>
  <main id="main">
    <section id="home" className="bio-band" aria-labelledby="about-title">
      <div className="section-shell bio-layout">
        <motion.aside className="bio-profile" initial={reducedMotion?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.45}}>
          <div className="profile-avatar"><img src="./assets/rebecca-portrait.webp" alt="Professional portrait of Rebecca Ssesanga" width="1200" height="1073" fetchPriority="high" /></div>
          <h1>Rebecca Ssesanga</h1>
          <p className="profile-role">AI Governance Researcher<br/>Technologist & Creative Innovator</p>
          <p className="profile-location"><MapPin size={15}/> Kampala, Uganda</p>
          <div className="profile-socials" aria-label="Social profiles">
            <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20}/></a>
            <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20}/></a>
            <a href={links.instagram} target="_blank" rel="noreferrer" aria-label="Nalybecks Hairstyles on Instagram"><Instagram size={20}/></a>
          </div>
          <p className="profile-motto">Responsible innovation. African imagination. Global impact.</p>
        </motion.aside>
        <motion.div id="about" className="bio-content" initial={reducedMotion?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.45,delay:.07}}>
          <h2 id="about-title">About me<span>.</span></h2>
          <p>I am an AI governance researcher, technologist and creative innovator based in Kampala, Uganda. With a background in software engineering, applied machine learning research, digital transformation and data protection, I explore how AI can be developed, deployed and governed responsibly.</p>
          <p>My work spans practical technology implementation, human oversight, accountability and inclusive AI governance, with particular interest in African perspectives. I am also the founder of <strong>Nalybecks Hairstyles</strong>, a mobile natural hair salon established in August 2016 and now evolving toward project-based hair artistry, Afrofuturism and creative technology.</p>
          <div className="bio-actions"><button className="bio-resume" onClick={openResume}><Download size={17}/> View résumé</button><a href="#research" className="bio-text-link">Explore my research</a></div>
          <div className="bio-facts">
            <section className="bio-interests" aria-label="Research interests">
              <h3>Interests</h3>
              <ul><li>AI governance, safety & accountability</li><li>Applied AI & machine learning</li><li>Data protection & digital innovation</li><li>Technology & African creativity</li></ul>
            </section>
            <section className="bio-education" aria-label="Education">
              <h3>Education</h3>
              {education.map(e=><div className="bio-degree" key={e.degree}><GraduationCap size={21} strokeWidth={1.5}/><div><strong>{e.degree}</strong><span>{e.school} · {e.date}</span></div></div>)}
            </section>
          </div>
        </motion.div>
      </div>
    </section>
    <section id="research" className="section-tint">
      <div className="section-shell section-pad">
        <SectionHead label="Research" title="Research" desc="Research at the intersection of AI risk, responsible innovation and real-world deployment."/>
        <div className="project-grid research-grid">{research.map(p=><ProjectCard project={p} key={p.title}/>)}</div>
      </div>
    </section>
    <section id="governance" className="section-shell section-pad">
      <SectionHead label="AI Governance & Safety" title="AI Governance & Safety" desc="Practical assessment, accountability and governance work informed by both technical and policy perspectives."/>
      <div className="project-grid">{governance.map(p=><ProjectCard project={p} key={p.title}/>)}</div>
      <div className="frameworks"><span>Frameworks & areas of interest</span><div>{['EU AI Act','NIST AI RMF','AU Continental AI Strategy','AI impact assessments','Data protection','Human oversight'].map(v=><span key={v}>{v}</span>)}</div></div>
    </section>
    <section id="technology" className="section-tint"><div className="section-shell section-pad">
      <SectionHead label="Technical portfolio" title="Technical portfolio" desc="Applied AI and software projects that explore practical challenges, emerging capabilities and creative possibilities."/>
      <div className="project-grid">{technical.map(p=><ProjectCard project={p} key={p.title}/>)}</div>
      <a className="secondary-btn portfolio-link" href={links.github} target="_blank" rel="noreferrer"><Github size={19}/> Explore my GitHub</a>
    </div></section>
    <section id="nalybecks-hairstyles" className="creative-section">
       <div className="section-shell section-pad">
         <div className="creative-top"><div className="creative-copy"><div className="eyebrow gold">Founded August 2016 · Mobile natural hair salon</div><h2>Nalybecks Hairstyles<span>.</span></h2><h3>Natural Hair Mastery, Hair Art & Technology</h3><p>I founded Nalybecks Hairstyles in August 2016 as a mobile natural hair salon. After pausing active client services in 2023 due to other professional and personal commitments, I have been repositioning the business towards the intersection of natural hairstyling, Afrofuturistic artistry and technology.</p><p>My long-term vision is an internationally recognised, project-based creative hair innovation studio focused on commissioned work, original collections, experimentation and creative collaborations.</p><a href={links.instagram} target="_blank" rel="noreferrer" className="creative-btn"><Instagram size={19}/> Follow Nalybecks Hairstyles</a></div>
         <div className="creative-visual" role="img" aria-label="Nalybecks Hairstyles editorial portrait based on a supplied photograph, showcasing sculptural cornrows, a braided bun and a gold statement earring against a violet and hot-pink background. Hair as art. Hair as innovation."><div className="creative-center"><span>Hair as art.</span><small>Hair as innovation.</small></div><span className="creative-credit">AI-assisted photo composition</span></div></div>
         <div className="brand-history" aria-label="Business evolution">
           <div><time>August 2016–2023</time><h3>Natural hair services</h3><p>Mobile salon and direct client hairstyling.</p></div>
           <div><time>Since 2023</time><h3>Creative repositioning</h3><p>Client services paused; online presence and technology experimentation continue.</p></div>
           <div><time>2027 · Planned</time><h3>Selective client engagement</h3><p>Complete the AI prototype, build artistic projects and gradually reintroduce client services.</p></div>
         </div>
         <h3 className="brand-vision-title">Creative direction</h3>
         <div className="vision-grid">{vision.map(v=><div className="vision-item" key={v.title}><v.icon size={27} strokeWidth={1.6}/><div><h4>{v.title}</h4><p>{v.body}</p></div></div>)}</div>
         <div className="prototype-callout"><div><span className="project-category">Available prototype · In development</span><h3>Nalybecks Afrofuturistic AI</h3><p>An experimental virtual hairstyle try-on prototype demonstrating the integration of AI and natural hairstyling. The prototype is available, with further development planned.</p></div><a className="creative-btn" href={links.hair} target="_blank" rel="noreferrer"><Github size={19}/> View prototype</a></div>
       </div>
    </section>
    <section id="insights" className="section-shell section-pad">
      <SectionHead label="Insights" title="AI Governance in Practice" desc="Accessible conversations about responsible technology, accountability and the decisions that shape AI’s impact."/>
      <div className="insight-list">{insights.map((article)=><article className="insight-row" key={article.title}><span className="insight-issue">{article.videoUrl?<Youtube size={23}/>:<BookOpen size={23}/>}</span><div><span className="project-category">{article.category}</span><h3>{article.title}</h3>{article.summary&&<p>{article.summary}</p>}</div><div className="insight-actions">{article.videoUrl&&<a className="insight-action" href={article.videoUrl} target="_blank" rel="noreferrer" aria-label={"Watch "+article.title+" on YouTube"}>Watch on YouTube</a>}{article.sections.length>0&&<button className="insight-secondary" onClick={()=>openDetail(article)}>Read overview</button>}</div></article>)}</div>
    </section>
    <section id="experience" className="section-tint"><div className="section-shell section-pad">
      <SectionHead label="Experience & credentials" title="Experience & credentials" desc="Professional experience in digital systems, privacy, research and responsible AI."/>
      <div className="experience-grid"><div className="timeline">{experience.map(e=><article key={e.role} className="timeline-entry"><div className="timeline-dot"/><time>{e.period}</time><h3>{e.role}</h3><strong>{e.org}</strong><p>{e.body}</p></article>)}</div>
      <div className="credential-panel"><h3><GraduationCap size={24}/> Education</h3>{education.map(e=><div className="education-item" key={e.degree}><h4>{e.degree}</h4><p>{e.school} · {e.date}</p></div>)}<h3 className="training-heading">Selected learning</h3><ul><li>ITU — AI Governance Fundamentals</li><li>Google Cloud — Responsible AI, LLMs and Generative AI</li><li>Supervised machine learning and data ethics</li></ul><button className="secondary-btn" onClick={openResume}>View résumé</button></div></div>
    </div></section>
    <section id="contact" className="contact-section"><div className="section-shell contact-inner"><div><h2>Let’s connect<span>.</span></h2><p>I welcome conversations about AI governance, research, applied technology, responsible innovation and creative collaborations.</p></div><div className="contact-links"><a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={24}/><span><strong>LinkedIn</strong><small>Professional enquiries & collaboration</small></span></a><a href={links.github} target="_blank" rel="noreferrer"><Github size={24}/><span><strong>GitHub</strong><small>Technical projects & governance work</small></span></a><a href={links.instagram} target="_blank" rel="noreferrer"><Instagram size={24}/><span><strong>Nalybecks Hairstyles</strong><small>Creative vision & hair artistry</small></span></a></div></div></section>
  </main>
  <footer><div className="section-shell footer-inner"><a href="#home" className="wordmark"><span className="logo-mark">RS<span>.</span></span><span>Rebecca Ssesanga</span></a><span>© 2026 Rebecca Ssesanga · Kampala, Uganda</span><a href="#home" className="text-link">Back to top</a></div></footer>
  <dialog ref={dialogRef} className="detail-dialog" aria-label={resume?"Résumé":detail?.title||"Project details"} onCancel={e=>{e.preventDefault();closeDialog()}} onClick={e=>{if(e.target===dialogRef.current)closeDialog()}}>
    <div className="dialog-top"><span className="eyebrow">{resume?'Résumé':detail?.category}</span><button className="icon-button" aria-label="Close detail" onClick={closeDialog}><X size={23}/></button></div>
    {detail&&<div className="dialog-body"><h2>{detail.title}</h2>{detail.status&&<span className="project-status"><CircleDot size={14}/>{detail.status}</span>}<p className="lead">{detail.summary}</p>{detail.sections.map(s=><section key={s.heading}><h3>{s.heading}</h3><p>{s.body}</p></section>)}{detail.link&&<a className="primary-btn" href={detail.link} target="_blank" rel="noreferrer">{detail.linkLabel}</a>}</div>}
    {resume&&<div className="dialog-body resume-content"><h2>Rebecca Ssesanga</h2><p className="resume-alias">Formerly Rebecca Lydia Nahurira</p><p className="lead">AI Governance Researcher · Technologist · Data Protection Officer</p><p>Kampala, Uganda · <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> · <a href={links.github} target="_blank" rel="noreferrer">GitHub</a></p><section><h3>Profile</h3><p>Software engineering and technology innovation professional with experience in applied machine learning research, digital transformation, data protection and AI governance.</p></section><section><h3>Experience</h3>{experience.map(e=><div className="resume-entry" key={e.role}><strong>{e.role}</strong><span>{e.org} · {e.period}</span><p>{e.body}</p></div>)}</section><section><h3>Education</h3>{education.map(e=><div className="resume-entry" key={e.degree}><strong>{e.degree}</strong><span>{e.school} · {e.date}</span></div>)}</section><section><h3>Selected projects & learning</h3><ul><li>AFRI-RISK (ongoing collaborative AI risk research)</li><li>Corn FAW Detector — MobileNetV2 Android application</li><li>AI Governance in Practice, AI Impact Assessment case study</li><li>Nalybecks Afrofuturistic AI — virtual hairstyle try-on prototype by Nalybecks Hairstyles</li><li>ITU AI Governance Fundamentals; Google Cloud Responsible AI/LLMs/GenAI</li></ul></section><button className="primary-btn print-btn" onClick={()=>window.print()}><Printer size={19}/> Print or save as PDF</button></div>}
  </dialog>
 </>;
};

createRoot(document.getElementById('root')!).render(<App/>);
