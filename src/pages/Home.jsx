import { ArrowUpRight, RadioTower, Code2, Clapperboard, Film, Camera, Headphones, Palette, Megaphone, ShieldCheck, Lightbulb, Award, Users, Workflow, MapPin, Phone, Mail, Globe2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading.jsx';
import ActionLink from '../components/ActionLink.jsx';
import { useContent } from '../content/SiteContent.jsx';

const services = [
  {icon:Code2,title:'Website, Application & Software Development',text:'Responsive websites, mobile and web applications, tailored software, UI/UX design, maintenance and technical support.'},
  {icon:Film,title:'Video & Film Production',text:'Commercials, brand films, corporate and training videos, documentaries, music videos, live event coverage and post-production.'},
  {icon:Clapperboard,title:'Animation & Motion Design',text:'2D and 3D animation, explainer videos, motion graphics, logo animation and visual storytelling.'},
  {icon:Camera,title:'Photography & Graphic Design',text:'Commercial and event photography, brand identity, visual systems, print and publication design.'},
  {icon:Headphones,title:'Audio & Podcast Production',text:'Podcast recording and production, voiceovers, jingles, audio branding, mixing and mastering.'},
  {icon:Megaphone,title:'Creative Strategy & Digital Distribution',text:'Creative direction, concept development, scriptwriting, content organisation, localisation and campaign rollout support.'}
];
const values = [
  { title: 'Innovation', text: 'We believe in exploring new ideas, adopting emerging technologies and finding better ways to communicate, create and deliver media experiences.' },
  { title: 'Creativity', text: 'We recognize creativity as the foundation of meaningful multimedia experiences. We encourage originality, imagination and the continuous development of fresh ideas.' },
  { title: 'Professionalism', text: 'We uphold professional standards in our communication, relationships, operations and service delivery.' },
  { title: 'Integrity', text: 'We value honesty, transparency, accountability and responsible conduct in all our engagements.' },
  { title: 'Excellence', text: 'We are committed to quality, continuous improvement and the pursuit of outstanding results in everything we do.' },
  { title: 'Connection', text: 'We believe that media and technology should bring people closer, strengthen communication and create opportunities for meaningful interaction.' },
  { title: 'Adaptability', text: 'We recognize that the multimedia environment is constantly evolving. We remain open to learning, innovation and positive transformation.' }
];
const process = [ ['01','Discovery & Strategy','Understand the organisation, audience, goals and requirements.'],['02','Concept & Architecture','Shape the creative direction, experience and technical plan.'],['03','Production & Engineering','Create, design, film, develop and assemble the agreed work.'],['04','Review, Testing & Refinement','Evaluate quality, incorporate feedback and improve the result.'],['05','Launch & Ongoing Support','Deliver the work and provide agreed post-launch assistance.'] ];

export default function Home() {
  const c = useContent();
  return <>
    <section className="home-hero">

      <div className="container hero-layout">
        <div className="hero-content">
          <div className="eyebrow eyebrow-hero"><span className="eyebrow-line"/> HEAVEN WAVES MULTIMEDIA</div>
          <h1>{c('home.hero.line1')}<br/><em>{c('home.hero.line2')}</em></h1>
          <p className="hero-description">{c('home.hero.description')}</p>
          <div className="hero-actions"><Link className="button button-gold" to="/about">Discover our company <ArrowUpRight size={17}/></Link><Link className="button button-outline" to="/services">Explore our services <ArrowUpRight size={16}/></Link></div>
          <div className="hero-note"><span className="hero-note-icon"><Globe2 size={17}/></span><span><strong>{c('home.hero.noteTitle')}</strong><small>{c('home.hero.noteText')}</small></span></div>
        </div>
        <div className="hero-visual">
          <img className="hero-production-image"
               src={c('home.hero.image') || "/assets/heaven-waves-african-production-hero.webp"}
               alt="Heaven Waves Multimedia African studio production"/>
        </div>
      </div>
    </section>

    <section className="section-pad home-about"><div className="container home-about-grid">
      <div><div className="eyebrow"><span className="eyebrow-line"/> ABOUT HEAVEN WAVES MULTIMEDIA</div><h2>{c('home.about.heading')} <em>{c('home.about.accent')}</em></h2></div>
      <div className="home-about-copy"><p>{c('home.about.p1')}</p><p>{c('home.about.p2')}</p><ActionLink to="/about">Read our company profile</ActionLink></div>
    </div></section>

    <section className="home-vision section-pad"><div className="container vision-grid">
      <article><span className="vision-icon"><Lightbulb/></span><div className="eyebrow eyebrow-hero">OUR VISION</div><h2>{c('home.vision.lead')} <em>{c('home.vision.accent')}</em> {c('home.vision.tail')}</h2></article>
      <article><span className="vision-icon"><Globe2/></span><div className="eyebrow eyebrow-hero">OUR MISSION</div><h2>{c('home.mission.lead')} <em>{c('home.mission.accent')}</em></h2></article>
    </div></section>

    <section className="section-pad home-services"><div className="container"><div className="section-topline"><SectionHeading eyebrow="WHAT WE DO" title="A broad range of" accent="creative and digital services." description="Our work brings together media production, visual communication and digital technology."/><span className="section-index">01 / SERVICES</span></div>
      <div className="home-service-grid">{services.map(({icon:Icon,title,text},i)=><article className="home-service-card" key={title}><div className="home-service-top"><span><Icon size={23}/></span><small>0{i+1}</small></div><h3>{title}</h3><p>{text}</p></article>)}</div>
      <div className="home-services-link"><Link to="/services">View service details <ArrowUpRight size={16}/></Link></div>
    </div></section>

    <section className="home-values section-pad"><div className="container values-layout"><div><div className="eyebrow"><span className="eyebrow-line"/> WHAT GUIDES US</div><h2>Our values shape <em>our work.</em></h2><p>Our corporate culture is guided by principles that inform how we create, collaborate and serve.</p></div><div className="value-pills">{values.map(({title,text},i)=><article className="value-card" key={title}><div className="value-card-heading"><i>{String(i+1).padStart(2,'0')}</i><strong>{title}</strong></div><p>{text}</p></article>)}</div></div></section>

    <section className="section-pad home-process"><div className="container"><div className="section-topline"><SectionHeading eyebrow="HOW WE WORK" title="From the first idea" accent="to delivery." description="A considered process helps us understand each assignment, develop the right approach and refine the final work."/><span className="section-index">02 / PROCESS</span></div><div className="home-process-grid">{process.map(([n,title,text])=><article key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="home-contact"><div className="container home-contact-inner"><div><div className="eyebrow eyebrow-hero"><span className="eyebrow-line"/> CONNECT WITH US</div><h2>{c('home.contact.heading')} <em>{c('home.contact.accent')}</em></h2><p>{c('home.contact.text')}</p></div><Link className="button button-light" to="/contact">Contact the company <ArrowUpRight size={17}/></Link></div></section>
  </>;
}

