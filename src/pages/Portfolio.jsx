import { BriefcaseBusiness, ArrowUpRight, RadioTower, Code2, Film, Camera, Palette, Layers3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading.jsx';
import { useContent } from '../content/SiteContent.jsx';
const groups = [
 [RadioTower,'Broadcasting & Media','Approved broadcasting, television, radio, live media and related production work.'],
 [Code2,'Websites & Digital Experiences','Approved websites, portals and other web-based experiences developed by the company.'],
 [Layers3,'Software & Applications','Approved software systems, mobile applications and digital platforms.'],
 [Film,'Video, Film & Animation','Approved film, video, animation, motion design and post-production work.'],
 [Camera,'Photography, Design & Branding','Approved photography, graphic design, brand identity and publication work.'],
 [Palette,'Other Corporate Projects','Other completed work that the company approves for inclusion and that does not fit the categories above.']
];
export default function Portfolio() {
 const c = useContent();
 return <>
  <section className="page-hero"><div className="container"><div className="eyebrow eyebrow-hero"><span className="eyebrow-line"/> OUR WORK</div><h1>Our <em>portfolio.</em></h1><p>{c('portfolio.hero.text')}</p><div className="breadcrumb">Home <span>/</span> Portfolio</div></div></section>
  <section className="section-pad"><div className="container"><SectionHeading eyebrow="HEAVEN WAVES MULTIMEDIA WORK" title="Creative work." accent="Digital experiences." description="The portfolio brings approved projects together so visitors can understand the range of work undertaken and explore selected examples."/><div className="portfolio-intro-copy"><p>Each portfolio entry will explain the project, the need or objective it addressed, the contribution made by Heaven Waves Multimedia and—where approved—the final output. Images, screenshots, video previews, project names, client identities and results will be included only when the relevant material has been provided and authorised for public use.</p></div><div className="portfolio-category-grid">{groups.map(([Icon,title,desc])=><article key={title}><span><Icon size={24}/></span><h2>{title}</h2><p>{desc}</p></article>)}</div><div className="portfolio-empty-state portfolio-owner-note"><span><BriefcaseBusiness size={34}/></span><h2>{c('portfolio.soon.title')}</h2><p>{c('portfolio.soon.text')}</p></div></div></section>
  <section className="soft-band"><div className="container"><h2>Have a project to discuss?</h2><p>Contact Heaven Waves Multimedia to start a conversation.</p><Link to="/contact">Contact the company <ArrowUpRight size={16}/></Link></div></section>
 </>;
}