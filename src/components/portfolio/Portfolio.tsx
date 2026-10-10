import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { ClientOnly } from '@tanstack/react-router';
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { enquiryHref, images, packages, photographer, projects, services, testimonials, type Project } from '@/data/portfolio';
const PhotoInstallation = lazy(() => import('./PhotoInstallation'));

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-35px' }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 400, damping: 38 }), sy = useSpring(y, { stiffness: 400, damping: 38 });
  const [label, setLabel] = useState('');
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    if (!window.matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return;
    setEnabled(true);
    const move = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target.closest('[data-cursor]') : null;
      const next = target?.getAttribute('data-cursor') || '';
      setLabel(next); x.set(e.clientX - (next ? 32.5 : 4.5)); y.set(e.clientY - (next ? 32.5 : 4.5));
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, [x,y]);
  return enabled ? <motion.div aria-hidden className={`custom-cursor ${label ? 'active' : ''}`} style={{ x: sx, y: sy }}>{label}</motion.div> : null;
}
function Hero({ onEnquire }: { onEnquire: () => void }) {
  const [ready, setReady] = useState(false);
  const [webgl, setWebgl] = useState(false);
  const [failed, setFailed] = useState(false);
  const reduced = useReducedMotion();
  const onReady = useCallback(() => setReady(true), []);
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
      setWebgl(Boolean(context));
      context?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch { setWebgl(false); }
  }, []);
  return <section className="hero film-noise" id="top" aria-label="Mira Sen photography">
    <div className="hero-topline eyebrow">PHOTOGRAPHER. STORYTELLER. OBSERVER.</div>
    <div className="hero-content">
      <motion.h1 className="display" initial={reduced ? false : { opacity:0, y:20 }} animate={{ opacity:1,y:0 }} transition={{ duration:1.3 }}><span>CAPTURING</span><span className="italic">MOMENTS</span><span>THAT STAY.</span></motion.h1>
      <p className="hero-sub">Wedding <span>•</span> Editorial <span>•</span> Fashion <span>•</span> Destination</p>
      <div className="hero-actions">
        <Button asChild variant="editorial" data-cursor="OPEN"><a href="#work">VIEW MY WORK <ArrowUpRight /></a></Button>
        <Button variant="quiet" onClick={onEnquire} data-cursor="OPEN">BOOK A SESSION <ArrowUpRight /></Button>
      </div>
    </div>
    <div className={`hero-installation ${ready && !failed ? 'ready' : ''}`} aria-hidden="true" onContextMenu={e => e.preventDefault()}>
      <div className="static-installation">
        <div className="static-photo wedding"><img src={projects[0].small} alt="" width={640} height={800} /></div>
        <div className="static-photo travel"><img src={projects[4].small} alt="" width={640} height={427} /></div>
        <div className="static-photo main"><img src={projects[1].image} alt="" width={1440} height={960} fetchPriority="high" /></div>
        <div className="static-photo portrait"><img src={projects[3].small} alt="" width={640} height={800} /></div>
      </div>
      {webgl && !reduced && !failed && <ClientOnly fallback={null}><Suspense fallback={null}><SceneBoundary onFailure={() => setFailed(true)}><PhotoInstallation onReady={onReady} /></SceneBoundary></Suspense></ClientOnly>}
    </div>
    <div className="hero-object-caption"><span>THE ART OF SEEING</span><span>01 — 06</span></div>
    <div className="hero-footer">
      <a className="scroll-indicator" href="#intro"><span className="scroll-line" /><span className="eyebrow">SCROLL TO EXPLORE</span></a>
      <span className="eyebrow">BASED IN CHENNAI. AVAILABLE WORLDWIDE.</span>
      <span className="availability eyebrow"><span className="status-dot" /> OPEN FOR COLLABORATIONS</span>
    </div>
  </section>;
}
import { Component, type ErrorInfo, type ReactNode } from 'react';
class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  override componentDidCatch(_error: Error, _info: ErrorInfo) { this.props.onFailure(); }
  override render() { return this.state.failed ? null : this.props.children; }
}
function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!visible) return;
    if (reduced) { setShown(value); return; }
    let frame = 0, start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const progress = Math.min((now - start) / 1500, 1);
      setShown(Math.round(value * (1 - (1-progress)**3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible,value,reduced]);
  return <div ref={ref}><div className="stat-number">{shown}{suffix}</div><div className="eyebrow">{label}</div></div>;
}
function Cinematic() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target:ref, offset:['start start','end end'] });
  const scale = useTransform(scrollYProgress,[0,1],[1,1.12]);
  const clipPath = useTransform(scrollYProgress,[.15,.85],['inset(100% 0 0 0)','inset(0% 0 0 0)']);
  const textY = useTransform(scrollYProgress,[0,1],[30,-55]);
  const reduced = useReducedMotion();
  return <section ref={ref} className="cinematic" aria-label="Every frame has a story"><div className="cinematic-sticky">
    <motion.div className="cinematic-image" style={reduced ? {} : { scale }}><img src={images.coast} alt="Silk and sea on the Atlantic coast" loading="lazy" width={1440} height={960} /></motion.div>
    {!reduced && <motion.div className="cinematic-image cinematic-second" style={{ clipPath }}><img src={images.destination} alt="A quiet moment on Lake Como" loading="lazy" width={1440} height={960} /></motion.div>}
    <span className="eyebrow">A FEELING, BEFORE A PHOTOGRAPH.</span>
    <motion.h2 className="display cinematic-title" style={reduced ? {} : { y:textY }}>EVERY FRAME<br /><em>HAS A STORY.</em></motion.h2>
  </div></section>;
}
function Magazine() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target:ref, offset:['start start','end end'] });
  const x = useTransform(scrollYProgress,[0,1],['0px','-1170px']);
  return <section className="gallery-scroll" ref={ref}><div className="gallery-sticky">
    <div className="gallery-heading wrap"><p className="eyebrow text-muted-foreground mb-5">A PERSONAL PERSPECTIVE</p><h2 className="display">THE WAY <em>I SEE IT.</em></h2></div>
    <motion.div className="gallery-track" style={{ x }}>
      <figure className="gallery-photo"><img src={images.coast} loading="lazy" alt="Movement on the coast" width={1440} height={960} /><figcaption><span>01 / MOVEMENT</span><span>ATLANTIC COAST</span></figcaption></figure>
      <div className="gallery-quote">“The best moments don’t ask to be noticed.”</div>
      <figure className="gallery-photo"><img src={images.portrait} loading="lazy" alt="Unfiltered portrait" width={960} height={1440} /><figcaption><span>02 / STILLNESS</span><span>CHENNAI</span></figcaption></figure>
      <figure className="gallery-photo"><img src={images.wedding} loading="lazy" alt="An intimate wedding moment" width={960} height={1440} /><figcaption><span>03 / CONNECTION</span><span>UDAIPUR</span></figcaption></figure>
      <div className="gallery-quote">“Chase the feeling. The light will follow.”</div>
      <figure className="gallery-photo"><img src={images.destination} loading="lazy" alt="Lake Como in the morning" width={1440} height={960} /><figcaption><span>04 / ELSEWHERE</span><span>LAKE COMO</span></figcaption></figure>
    </motion.div>
  </div></section>;
}
function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => setIndex(i => (i+1)%testimonials.length),7000);
    return () => clearInterval(timer);
  },[reduced]);
  const t = testimonials[index];
  if (!t) return null;
  return <section className="testimonials section wrap" aria-label="Kind words from clients">
    <p className="eyebrow">WORDS THAT STAY WITH ME</p><div className="quote-mark">“</div>
    <AnimatePresence mode="wait"><motion.div key={index} initial={reduced ? false : { opacity:0,y:10 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0,y:-10 }} transition={{ duration:.6 }}>
      <blockquote className="testimonial-text">{t.quote}</blockquote><p className="testimonial-author">{t.author}</p><p className="testimonial-detail">{t.detail}</p>
    </motion.div></AnimatePresence>
    <div className="testimonial-controls"><Button variant="quiet" size="icon" aria-label="Previous testimonial" onClick={() => setIndex((index-1+testimonials.length)%testimonials.length)}><ArrowLeft /></Button>{testimonials.map((_,i) => <Button key={i} variant="quiet" className={`testimonial-dot ${i === index ? 'active' : ''}`} aria-label={`Show testimonial ${i+1}`} aria-pressed={i === index} onClick={() => setIndex(i)} />)}<Button variant="quiet" size="icon" aria-label="Next testimonial" onClick={() => setIndex((index+1)%testimonials.length)}><ArrowRight /></Button></div>
  </section>;
}
function ProjectViewer({ project, close, next, onEnquire }: { project:Project|null; close:()=>void; next:()=>void; onEnquire:()=>void }) {
  return <Dialog open={Boolean(project)} onOpenChange={open => { if (!open) close(); }}><DialogContent className="project-dialog">
    {project && <><p className="eyebrow text-muted-foreground">{project.category} / {project.location} / {project.year}</p><DialogTitle>{project.title}</DialogTitle><DialogDescription className="project-story">{project.story}</DialogDescription>
      {project.gallery.map((src,i) => <img key={src} className="project-dialog-photo" src={src} alt={`${project.title} — frame ${i+1}`} loading={i === 0 ? 'eager' : 'lazy'} width={1440} height={960} />)}
      <div className="project-dialog-bottom"><Button variant="quiet" onClick={onEnquire}>LET’S TELL YOUR STORY <ArrowUpRight /></Button><Button variant="quiet" onClick={next}>NEXT STORY <ArrowRight /></Button></div>
    </>}
  </DialogContent></Dialog>;
}
function Enquiry({ selected, onClose }: { selected:string|null; onClose:()=>void }) {
  const [draft, setDraft] = useState(false);
  return <Dialog open={selected !== null} onOpenChange={open => { if (!open) { onClose(); setDraft(false); } }}><DialogContent className="enquiry-dialog">
    <DialogTitle>Let’s create something timeless.</DialogTitle><DialogDescription>Tell me a little about your story.</DialogDescription>
    <form className="enquiry-form" onSubmit={e => {
      e.preventDefault(); const data = new FormData(e.currentTarget);
      const subject = `Photography enquiry — ${data.get('session')}`;
      const body = `Hello ${photographer.firstName},\n\nI’m ${data.get('name')}.\nEmail: ${data.get('email')}\nProject: ${data.get('session')}\n\n${data.get('story')}\n\nLooking forward to hearing from you.`;
      window.location.href = `mailto:${photographer.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setDraft(true);
    }}>
      <label>YOUR NAME<input name="name" autoComplete="name" placeholder="Your name" required /></label>
      <label>EMAIL ADDRESS<input type="email" name="email" autoComplete="email" placeholder="you@example.com" required /></label>
      <label>YOUR STORY<select key={selected} name="session" defaultValue={selected || 'WEDDINGS'}>{['WEDDINGS','EDITORIAL','PORTRAITS','DESTINATION','ESSENTIAL','SIGNATURE','OTHER'].map(s => <option key={s}>{s}</option>)}</select></label>
      <label>A FEW WORDS ABOUT YOUR PLANS<textarea name="story" placeholder="The occasion, the place, the feeling…" required /></label>
      <Button variant="editorial" type="submit" data-cursor="OPEN">START A CONVERSATION <ArrowUpRight /></Button>
      <p className="enquiry-note" role="status">{draft ? 'Your email draft is ready in your email app. Please send it there to complete your enquiry.' : 'This opens a personal email draft. Nothing is sent until you choose to send it.'}</p>
    </form>
  </DialogContent></Dialog>;
}
export function Portfolio() {
  const [scrolled, setScrolled] = useState(false), [menu, setMenu] = useState(false);
  const [project, setProject] = useState<Project|null>(null), [enquiry, setEnquiry] = useState<string|null>(null);
  useEffect(() => { const scroll = () => setScrolled(window.scrollY > 60); scroll(); window.addEventListener('scroll',scroll,{ passive:true }); return () => window.removeEventListener('scroll',scroll); },[]);
  const openEnquiry = (s = 'WEDDINGS') => setEnquiry(s);
  return <>
    <a href="#intro" className="skip-link">Skip to content</a><Cursor />
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <a href="#top" className="brand" aria-label={`${photographer.name} home`}>{photographer.name}<span className="brand-sub">PHOTOGRAPHY & VISUAL STORIES</span></a>
      <nav className="nav-links" aria-label="Main navigation"><a href="#work">WORK</a><a href="#about">ABOUT</a><a href="#services">SERVICES</a><a className="nav-contact" href="#contact">LET’S TALK <ArrowUpRight className="inline ml-3 size-3" /></a></nav>
      <Button variant="quiet" className="menu-button" onClick={() => setMenu(true)} aria-label="Open menu">MENU <Plus /></Button>
    </header>
    <main>
      <Hero onEnquire={() => openEnquiry()} />
      <section id="intro" className="intro wrap"><p className="eyebrow">01 / A LITTLE ABOUT MY WORLD</p><Reveal><h2 className="display">NOT JUST<br />PHOTOGRAPHS.<br /><em>MEMORIES.</em></h2></Reveal><Reveal className="intro-copy"><p className="copy">I create photographs that feel honest, cinematic and timeless — from intimate celebrations to bold editorial stories.</p><Button asChild variant="quiet"><a href="#about">ABOUT THE ARTIST <ArrowUpRight /></a></Button></Reveal></section>
      <section id="work" className="work-section section wrap"><Reveal className="section-heading"><h2 className="display">SELECTED <em>WORK.</em></h2><p className="eyebrow">A COLLECTION OF FEELINGS<br />2025 — 2026</p></Reveal>
        <div className="work-grid">{projects.map((p,i) => <Reveal className={`project ${p.shape}`} key={p.id}><Button variant="photograph" data-cursor="VIEW" onClick={() => setProject(p)} aria-label={`View ${p.title}`}><div className="project-image"><img src={p.image} srcSet={`${p.small} 640w, ${p.image} 1440w`} sizes={p.shape === 'wide' ? '90vw' : '(max-width: 700px) 90vw, 50vw'} loading="lazy" alt={p.title} width={p.shape === 'portrait' ? 960 : 1440} height={p.shape === 'portrait' ? 1440 : 960} /><span className="image-view">EXPLORE STORY <ArrowUpRight size={15} /></span></div><div className="project-meta"><div><h3 className="project-title">{p.title}</h3><p className="eyebrow">0{i+1} / {p.category}</p></div><span className="project-year">{p.year}</span></div></Button></Reveal>)}</div>
      </section>
      <Cinematic />
      <section id="services" className="section wrap"><Reveal className="section-heading"><h2 className="display">YOUR STORY.<br /><em>MY PERSPECTIVE.</em></h2><p className="eyebrow">02 / WHAT I DO</p></Reveal><div className="services-list">{services.map((s,i) => <div key={s.title} className="service-row"><Button variant="quiet" className="service-button" data-cursor="OPEN" onClick={() => openEnquiry(s.title)}><span className="service-number">0{i+1}</span><span className="service-name">{s.title}</span><span className="service-description">{s.description}</span><ArrowUpRight /></Button><div className="service-preview"><img src={s.image} loading="lazy" alt="" width={300} height={400} /></div></div>)}</div></section>
      <section id="about" className="about section wrap"><Reveal className="about-photo"><img src={photographer.portrait} alt="Mira Sen in her photography studio" loading="lazy" width={960} height={1440} /><span className="eyebrow">MOST AT HOME, BEHIND THE LENS.</span></Reveal><Reveal className="about-copy"><p className="eyebrow">03 / THE PERSON BEHIND THE PICTURES</p><h2 className="display">HELLO,<br />I’M <em>{photographer.firstName.toUpperCase()}.</em></h2><p className="copy">{photographer.biography}</p><p className="signature">{photographer.firstName} Sen</p><div className="stats"><Counter value={15} suffix="+" label="YEARS OF SEEING" /><Counter value={250} suffix="+" label="STORIES TOLD" /><Counter value={18} suffix="" label="COUNTRIES EXPLORED" /></div></Reveal></section>
      <Magazine /><Testimonials />
      <section className="section wrap"><Reveal className="section-heading"><h2 className="display">SOMETHING<br /><em>JUST FOR YOU.</em></h2><p className="eyebrow">04 / THE EXPERIENCE</p></Reveal><div className="package-grid">{packages.map((p,i) => <Reveal className="package" key={p.name}><p className="package-number">0{i+1}</p><h3>{p.name}</h3><p className="package-subtitle">{p.subtitle}</p><p className="copy">{p.description}</p><ul>{p.includes.map(item => <li key={item}>{item}</li>)}</ul><Button variant="quiet" data-cursor="OPEN" onClick={() => openEnquiry(p.name)}>ENQUIRE FOR DETAILS <ArrowUpRight /></Button></Reveal>)}</div></section>
      <section className="social section wrap"><div className="section-heading"><h2 className="display">FOLLOW <em>THE JOURNEY.</em></h2><p className="eyebrow">LIFE BETWEEN THE FRAMES</p></div><div className="social-grid">{[projects[0],projects[1],projects[3],projects[4],projects[2],projects[0]].map((p,i) => <a href={photographer.social.Instagram} target="_blank" rel="noreferrer" key={i} aria-label={`View ${p.title} on Instagram`}><img src={p.small} loading="lazy" alt={p.title} width={640} height={800} /></a>)}</div><div className="social-bottom"><p className="eyebrow">{photographer.instagramHandle}</p><Button asChild variant="quiet"><a href={photographer.social.Instagram} target="_blank" rel="noreferrer">FOLLOW ON INSTAGRAM <ArrowUpRight /></a></Button></div></section>
      <section id="contact" className="final-cta film-noise"><div className="final-image"><img src={images.coast} loading="lazy" width={1440} height={960} alt="A timeless moment at the edge of the sea" /></div><div className="final-content wrap"><p className="eyebrow">THE NEXT STORY COULD BE YOURS.</p><h2 className="display">LET’S CREATE<br />SOMETHING<br /><em>TIMELESS.</em></h2><p className="copy">Available for weddings, editorial projects, portraits and destination stories.</p><Button variant="editorial" data-cursor="OPEN" onClick={() => openEnquiry()}>START A CONVERSATION <ArrowUpRight /></Button></div></section>
    </main>
    <footer className="footer wrap"><div className="footer-top"><a href="#top" className="brand">{photographer.name}<span className="brand-sub">PHOTOGRAPHY & VISUAL STORIES</span></a><div className="footer-links">{Object.entries(photographer.social).map(([name,url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>)}<a href={enquiryHref()}>Email</a><a href={photographer.whatsapp ? `https://wa.me/${photographer.whatsapp}` : enquiryHref('WhatsApp contact details')}>WhatsApp</a></div></div><div className="footer-bottom"><span>© 2026 {photographer.name}. ALL RIGHTS RESERVED.</span><span>{photographer.location.toUpperCase()}</span><Button asChild variant="quiet"><a href="#top">BACK TO TOP <ArrowUp /></a></Button></div></footer>
    <ProjectViewer project={project} close={() => setProject(null)} next={() => { const current = projects.findIndex(p => p.id === project?.id); setProject(projects[(current+1)%projects.length] ?? null); document.querySelector('.project-dialog')?.scrollTo({ top:0 }); }} onEnquire={() => { setProject(null); openEnquiry(); }} />
    <Enquiry selected={enquiry} onClose={() => setEnquiry(null)} />
    <Dialog open={menu} onOpenChange={setMenu}><DialogContent className="mobile-menu-dialog"><DialogTitle className="sr-only">Navigation</DialogTitle><DialogDescription className="sr-only">Explore Mira Sen photography</DialogDescription><nav aria-label="Mobile navigation">{[['WORK','work'],['ABOUT','about'],['SERVICES','services'],['CONTACT','contact']].map(([name,id]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{name}</a>)}</nav><p className="eyebrow text-muted-foreground mt-14">{photographer.location}</p></DialogContent></Dialog>
  </>;
}
