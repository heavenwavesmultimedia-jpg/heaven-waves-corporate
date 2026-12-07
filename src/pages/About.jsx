import { ArrowUpRight, Building2, Network, ShieldCheck, Lightbulb, Palette, Globe2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading.jsx';
import { useContent } from '../content/SiteContent.jsx';

const values = [
 ['Innovation','We believe in exploring new ideas, adopting emerging technologies and finding better ways to communicate, create and deliver media experiences.'],
 ['Creativity','We recognize creativity as the foundation of meaningful multimedia experiences. We encourage originality, imagination and the continuous development of fresh ideas.'],
 ['Professionalism','We uphold professional standards in our communication, relationships, operations and service delivery.'],
 ['Integrity','We value honesty, transparency, accountability and responsible conduct in all our engagements.'],
 ['Excellence','We are committed to quality, continuous improvement and the pursuit of outstanding results in everything we do.'],
 ['Connection','We believe that media and technology should bring people closer, strengthen communication and create opportunities for meaningful interaction.'],
 ['Adaptability','We recognize that the multimedia environment is constantly evolving. We remain open to learning, innovation and positive transformation.']
];
const process = [
 ['01 — Discovery & Strategy','We learn about the organisation, its goals, target audience and technical or creative requirements.'],
 ['02 — Concept & Architecture','We develop the creative direction and project structure. Depending on the assignment, this may include scripts, storyboards, UI/UX wireframes or system architecture.'],
 ['03 — Production & Engineering','Our creative and development work moves into execution, including filming, design, coding and asset creation as appropriate to the project.'],
 ['04 — Review, Testing & Refinement','We assess quality, test the work, consider feedback and make agreed refinements so the result meets the project requirements.'],
 ['05 — Launch & Ongoing Support','We prepare the completed work for delivery across the agreed web, app or media channels and provide ongoing maintenance or optimisation where included in the engagement.']
];
export default function About() {
 const c = useContent();
 return <>
  <section className="page-hero"><div className="container"><div className="eyebrow eyebrow-hero"><span className="eyebrow-line"/> THE COMPANY</div><h1>About <em>Heaven Waves.</em></h1><p>{c('about.hero.text')}</p><div className="breadcrumb">Home <span>/</span> About</div></div></section>
  <section className="section-pad"><div className="container about-intro"><div><SectionHeading eyebrow="OUR IDENTITY" title="Creative thinking." accent="Practical technology."/><p className="large-copy">{c('about.identity.p1')}</p><p className="body-copy">{c('about.identity.p2')}</p></div><div className="about-panel"><span className="about-panel-icon"><Building2 size={27}/></span><h3>{c('about.panel.title')}</h3><p>{c('about.panel.text')}</p></div></div></section>
  <section className="section-pad about-what-we-do"><div className="container"><SectionHeading eyebrow="WHAT WE DO" title="Creative media and" accent="digital development." description="Our work supports organisations from the early planning of an idea through creation, development and delivery."/><div className="about-copy-block"><p>{c('about.whatwedo.p1')}</p><p>{c('about.whatwedo.p2')}</p></div></div></section>
  <section className="about-vision-band section-pad"><div className="container vision-grid"><article><span className="vision-icon"><Lightbulb/></span><div className="eyebrow eyebrow-hero">OUR VISION</div><h2>{c('about.vision')}</h2></article><article><span className="vision-icon"><Globe2/></span><div className="eyebrow eyebrow-hero">OUR MISSION</div><h2>{c('about.mission')}</h2></article></div></section>
  <section className="section-pad"><div className="container"><SectionHeading eyebrow="OUR CORE VALUES" title="The principles behind" accent="the work." description="Our corporate culture is guided by values that shape our decisions, relationships and delivery."/><div className="about-values-grid">{values.map(([title,text],i)=><article key={title}><span>{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
  <section className="section-pad about-approach"><div className="container principle-grid"><div><SectionHeading eyebrow="OUR APPROACH" title="Creative and technical" accent="under one roof."/><p className="large-copy">We bring the creative and technical parts of a project into one coordinated process, from early ideas and planning through production, delivery and support.</p></div><div className="principle-list"><div><Palette/><div><h3>Creative communication</h3><p>Visual and audio content shaped to communicate clearly and engage audiences.</p></div></div><div><Network/><div><h3>Digital development</h3><p>Websites, applications and software solutions designed around organisational needs.</p></div></div><div><ShieldCheck/><div><h3>Quality and accountability</h3><p>Professional standards, review and refinement throughout project delivery.</p></div></div></div></div></section>
  <section className="section-pad about-process"><div className="container"><SectionHeading eyebrow="HOW WE WORK" title="A considered route" accent="from idea to delivery." description="We work to understand the assignment, agree the right approach and refine the result against the project requirements."/><div className="about-process-grid">{process.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
  <section className="section-pad about-commitment"><div className="container"><SectionHeading eyebrow="OUR COMMITMENT" title="Meaningful work," accent="delivered with care."/><p className="large-copy">{c('about.commitment')}</p></div></section>
  <section className="simple-cta"><div className="container"><h2>Explore the services and work of Heaven Waves Multimedia.</h2><Link className="button button-gold" to="/services">Explore our services <ArrowUpRight size={17}/></Link></div></section>
 </>;
}
