import {useEffect,useState,type ReactNode} from 'react';
import {AnimatePresence,MotionConfig,motion,useReducedMotion,useScroll,useTransform} from 'framer-motion';
import {Menu,X,Download,MessageCircle,Keyboard,FileText,Table2,Monitor,FolderOpen,Printer,Plus,ArrowUpRight} from 'lucide-react';
import {blocks,faqs,wa,phone,email} from './data';
const B=(id:string)=>blocks.find(b=>b.id===id)!;
const links=[['home','Home'],['about','About'],['skills','Skills'],['services','Services'],['education','Education'],['portfolio','Work'],['contact','Contact']];
const up={initial:{opacity:0,y:36},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.15},transition:{duration:.6}};
const CV=({label='Download CV'})=><motion.a whileHover={{y:-3}} whileTap={{scale:.96}} className="btn" href="/Bilal_Salman_CV.pdf" download><Download size={17}/>{label}</motion.a>;
const Btn=({href,children}:{href:string;children:ReactNode})=><motion.a whileHover={{y:-3}} whileTap={{scale:.96}} className="btn primary" href={href} {...(href.startsWith('http')?{target:'_blank',rel:'noreferrer'}:{})}>{children}</motion.a>;
const S=({id,title,children,cls=''}:{id:string;title:string;children:ReactNode;cls?:string})=><section id={id} className={cls}><motion.h2 {...up}>{title}</motion.h2>{children}</section>;

const Word=()=><div className="app"><header>Document1 — Word</header><div className="paper"><b>Office Notice</b><i/><i/><em>Meeting agenda</em><i/><i style={{width:'60%'}}/><div className="cells c3">{['Time','Topic','Owner','10:00','Updates','Demo'].map(c=><span key={c}>{c}</span>)}</div></div></div>;
const Excel=()=><div className="app excel"><header>Stock.xlsx — Excel</header><div className="cells c4">{['','A','B','C','1','Item','Qty','Unit','2','Paper','40','Ream','3','Pens','120','Pcs','4','Files','35','Pcs','5','Toner','6','Pcs'].map((c,i)=><span key={i}>{c}</span>)}</div></div>;
const Entry=()=><div className="app"><header>Records — demo data</header>{[['Person A','Saved'],['Person B','Saved'],['Person C','Review']].map(([n,s])=><div className="rec" key={n}><span>{n}</span><small>City, contact, date</small><b className={s}>{s}</b></div>)}</div>;
const Pc=()=><div className="app"><header>My files</header><div className="files">{['Documents','Spreadsheets','Records','Print ready'].map((f,i)=><span key={f}>{i<3?<FolderOpen/>:<Printer/>}{f}</span>)}</div></div>;
const skills=[{n:'Data Entry',i:Keyboard,l:B('data').items!,v:<Entry/>},{n:'Microsoft Word',i:FileText,l:B('word').items!,v:<Word/>},{n:'Microsoft Excel',i:Table2,l:B('excel').items!,v:<Excel/>},{n:'Computer Operations',i:Monitor,l:B('computer').items!,v:<Pc/>}];
const work=[['Excel data management','A stock list arranged in clear rows and columns.','Data entry, cell formatting, tables',<Excel/>],['Professional Word document','An office notice with headings and a table.','Formatting, layout, tables',<Word/>],['Data entry demonstration','Sample records with a review status.','Structured entry, checking',<Entry/>]] as const;

function Photo(){const[bad,set]=useState(false);return <motion.div className="photo" initial={{clipPath:'inset(100% 0 0 0)'}} animate={{clipPath:'inset(0% 0 0 0)'}} transition={{duration:1,delay:.2}}>{bad?<div role="img" aria-label="Photo of Bilal Salman coming soon"><b>BS</b><span>Bilal Salman</span></div>:<img src="/images/bilal-salman.jpg" alt="Bilal Salman, data entry and computer operator" onError={()=>set(true)}/>}</motion.div>}

export default function App(){
const[open,setOpen]=useState(false),[tab,setTab]=useState(0),[active,setActive]=useState('home'),[faq,setFaq]=useState(0);
const{scrollYProgress,scrollY}=useScroll(),reduce=useReducedMotion(),par=useTransform(scrollY,[0,700],[0,reduce?0:70]);
useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:'-45% 0px -50% 0px'});links.forEach(([id])=>{const el=document.getElementById(id);el&&o.observe(el)});return()=>o.disconnect()},[]);
const sk=skills[tab];
return <MotionConfig reducedMotion="user">
<motion.div className="progress" style={{scaleX:scrollYProgress}}/>
<header className="top"><a className="logo" href="#home">Bilal Salman</a><button className="menu" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
<nav className={open?'open':''}>{links.map(([id,l])=><a key={id} href={'#'+id} className={active===id?'on':''} onClick={()=>setOpen(false)}>{l}{active===id&&<motion.span layoutId="ind"/>}</a>)}<CV/></nav></header>
<main>
<section id="home" className="hero"><motion.div initial="h" animate="s" variants={{s:{transition:{staggerChildren:.12}}}}>
{[<p className="status"><i/>Open to work opportunities</p>,<h1>Bilal<br/><span>Salman</span></h1>,<h3>Data Entry &amp; Computer Operator Professional</h3>,<p>Organized data handling, clean document preparation and efficient everyday office tasks on the computer.</p>,<div className="row"><Btn href="#portfolio">Explore My Work</Btn><Btn href="#contact">Let’s Connect</Btn><CV/></div>].map((el,i)=><motion.div key={i} variants={{h:{opacity:0,y:30},s:{opacity:1,y:0}}}>{el}</motion.div>)}</motion.div>
<motion.div className="stage" style={{y:par}}><Photo/><div className="float f1"><FileText/><span>Word<small>Documents</small></span></div><div className="float f2"><Table2/><span>Excel<small>Spreadsheets</small></span></div><div className="float f3"><Keyboard/><span>Data entry<i/></span></div></motion.div></section>

<S id="about" title="Careful work, clearly organized." cls="about"><motion.div {...up} className="editorial"><p className="lead">{B('about').text}</p><blockquote>{B('objective').text}</blockquote></motion.div></S>
<div className="ticker" aria-hidden="true"><div>{[0,1].map(k=><span key={k}>{B('skills').items!.map(x=><b key={x}>{x}<Plus/></b>)}</span>)}</div></div>
<S id="overview" title="At a glance"><p className="lead">{B('intro').text}</p><div className="bento">{[['Records','Structured, consistent data entry.'],['Documents','Readable, well formatted Word files.'],['Spreadsheets','Tidy Excel sheets and tables.'],['Growth','Studying for a Computer Operator Diploma.']].map(([t,d])=><motion.article {...up} key={t}><h4>{t}</h4><p>{d}</p></motion.article>)}</div></S>

<S id="skills" title="What I can do"><div className="tabs" role="tablist">{skills.map((s,i)=><button role="tab" aria-selected={i===tab} key={s.n} onClick={()=>setTab(i)}><s.i/>{s.n}</button>)}</div>
<AnimatePresence mode="wait"><motion.div key={tab} className="panel" role="tabpanel" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}}><div><h4>{sk.n}</h4><ul>{sk.l.map(x=><li key={x}>{x}</li>)}</ul></div>{sk.v}</motion.div></AnimatePresence></S>

<S id="services" title="Services"><div className="services">{B('services').cards!.map(([t,d],i)=>{const I=[Keyboard,FileText,Table2,FolderOpen,Printer,Monitor][i];return <motion.article {...up} whileHover={{y:-8}} key={t}><I size={34}/><h4>{t}</h4><p>{d}</p></motion.article>})}</div></S>

<S id="portfolio" title="Demonstration work"><p>Practice projects made with dummy data. They are not client work.</p><div className="gallery">{work.map(([t,d,k,v])=><motion.article {...up} key={t}><div className="thumb">{v}</div><small>Practice / demo</small><h4>{t}<ArrowUpRight/></h4><p>{d}</p><p className="tags">Skills: {k}</p></motion.article>)}</div></S>

<S id="education" title="Education"><ol className="timeline">{[...B('education').cards!,...B('training').cards!].map(([t,d])=><motion.li {...up} key={t}><h4>{t}</h4><p>{d}</p></motion.li>)}</ol></S>

<S id="process" title="How I work"><div className="flow"><motion.i initial={{scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true}} transition={{duration:1.4}}/>{B('process').cards!.map(([t,d],i)=><motion.div {...up} transition={{delay:i*.25}} key={t}><b>{i+1}</b><h4>{t}</h4><p>{d}</p></motion.div>)}</div></S>

<S id="strengths" title="Strengths"><ul className="big">{B('strengths').items!.map(x=><motion.li {...up} key={x}>{x}</motion.li>)}</ul></S>
<S id="careers" title="Roles I am looking for"><div className="pills">{B('careers').items!.map(x=><motion.span whileHover={{scale:1.06}} key={x}>{x}</motion.span>)}</div><h4>Why work with Bilal</h4><p>{B('why').items!.join(', ')}.</p></S>

<S id="faq" title="Questions" cls="faq">{faqs.map(([q,a],i)=><div key={q}><button aria-expanded={faq===i} onClick={()=>setFaq(faq===i?-1:i)}>{q}<Plus/></button><AnimatePresence initial={false}>{faq===i&&<motion.p initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}>{a}</motion.p>}</AnimatePresence></div>)}</S>

<S id="contact" title="Have office work to discuss?" cls="contact"><p>Send a message on WhatsApp. You can check it before you send it.</p><div className="row"><span className="pulse"><Btn href={wa}><MessageCircle/>Let’s Talk on WhatsApp</Btn></span><CV/></div><p><a href={'tel:'+phone}>{phone}</a></p><p><a href={'mailto:'+email}>{email}</a></p></S>
</main>
<footer><strong>Bilal Salman</strong><p>Organized data. Clean documents.</p><div className="row">{links.map(([id,l])=><a key={id} href={'#'+id}>{l}</a>)}</div><p><a href={wa}>WhatsApp</a> · <a href={'tel:'+phone}>{phone}</a> · <a href={'mailto:'+email}>{email}</a></p><p>Rahim Yar Khan, Pakistan. © {new Date().getFullYear()}</p></footer>
<a className="fab" href={wa} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/></a>
</MotionConfig>}
