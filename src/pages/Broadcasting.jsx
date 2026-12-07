import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading.jsx';
import { siteConfig } from '../config/site.js';
import { useContent } from '../content/SiteContent.jsx';


export default function Broadcasting() {
 const c = useContent();
 const broadcastingBaseUrl = (siteConfig.broadcastingUrl || c('broadcasting.url') || 'https://tv.heavenwavesmultimedia.com').replace(/\/+$/,'');
 return <>
  <section className="page-hero page-hero-broadcast"><div className="container"><div className="eyebrow eyebrow-hero"><span className="eyebrow-line"/> BROADCASTING DIVISION</div><h1>Heaven Waves <em>TV & Radio.</em></h1><p>{c('broadcasting.hero.text')}</p><div className="breadcrumb">Home <span>/</span> Broadcasting</div></div></section>
  <section className="section-pad broadcast-showcase-section"><div className="broadcast-network-glow" aria-hidden="true"/><div className="container broadcast-showcase-content"><div className="broadcasting-intro"><SectionHeading eyebrow="INDEPENDENT BROADCASTING PLATFORM" title="Two ways to" accent="stay connected." description="Heaven Waves TV and Heaven Waves Radio bring visual and audio broadcasting together under the Heaven Waves Multimedia family."/></div>
  <div className="broadcast-service-grid"><a className="broadcast-brand-card" href={`${broadcastingBaseUrl}/live-tv`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}><img className="broadcast-brand-image" src="/assets/heaven-waves-tv-brand.webp" alt="Official Heaven Waves TV logo"/><small>TELEVISION</small><h2>Heaven Waves TV</h2><p>Access the existing television experience through the independent broadcasting platform.</p></a><a className="broadcast-brand-card" href={`${broadcastingBaseUrl}/live-radio`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}><img className="broadcast-brand-image" src="/assets/heaven-waves-radio-brand.webp" alt="Official Heaven Waves Radio logo"/><small>RADIO</small><h2>Heaven Waves Radio</h2><p>Access the existing radio listening experience through the independent broadcasting platform.</p></a></div>
  <div className="platform-access"><div><small>EXISTING PLATFORM</small><h3>Continue to Heaven Waves TV & Radio</h3><p>Visit the independent Heaven Waves TV & Radio platform.</p></div><a className="button button-gold" href={broadcastingBaseUrl} target="_blank" rel="noopener noreferrer">Open broadcasting platform <ExternalLink size={16}/></a></div>
  </div></section>
  <section className="soft-band"><div className="container"><h2>Heaven Waves TV & Radio is run as its own platform.</h2><p>It has its own website and app, and the links on this page take you straight to it.</p><Link to="/about">Learn more about the company <ArrowUpRight size={16}/></Link></div></section>
 </>;
}