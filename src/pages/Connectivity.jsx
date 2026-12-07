import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading.jsx';
import { siteConfig } from '../config/site.js';

// Connectivity division: SimPlatinum travel eSIM platform (runs as its own website).
export default function Connectivity() {
 const simPlatinumUrl = (siteConfig.connectivityUrl || 'https://simplatinum.heavenwavesmultimedia.com').replace(/\/+$/,'');
 return <>
  <section className="page-hero page-hero-broadcast"><div className="container"><div className="eyebrow eyebrow-hero"><span className="eyebrow-line"/> CONNECTIVITY DIVISION</div><h1>SimPlatinum <em>Travel eSIM.</em></h1><p>The digital connectivity platform within the Heaven Waves Multimedia family, keeping travellers connected in more than 190 destinations.</p><div className="breadcrumb">Home <span>/</span> Connectivity</div></div></section>
  <section className="section-pad broadcast-showcase-section"><div className="broadcast-network-glow" aria-hidden="true"/><div className="container broadcast-showcase-content"><div className="broadcasting-intro"><SectionHeading eyebrow="INDEPENDENT CONNECTIVITY PLATFORM" title="Connect" accent="without borders." description="SimPlatinum provides prepaid travel data eSIMs: buy online, scan a QR code and get mobile internet on trusted local networks the moment you land, with no physical SIM card and no roaming surprises."/></div>
  <div className="broadcast-service-grid"><a className="broadcast-brand-card" href={`${simPlatinumUrl}/destinations`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}><img className="broadcast-brand-image" src="/assets/simplatinum-esim-brand.webp" alt="SimPlatinum logo" loading="lazy"/><small>TRAVEL eSIM</small><h2>Buy a travel eSIM</h2><p>Country, regional and global data plans for more than 190 destinations, delivered instantly to your phone.</p></a><a className="broadcast-brand-card" href={`${simPlatinumUrl}/account`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}><img className="broadcast-brand-image" src="/assets/simplatinum-account-brand.webp" alt="SimPlatinum eSIM globe" loading="lazy"/><small>CUSTOMER ACCOUNT</small><h2>Manage your eSIMs</h2><p>Installation codes, data balance, top-ups and customer support in one secure account.</p></a></div>
  <div className="platform-access"><div><small>INDEPENDENT PLATFORM</small><h3>Continue to SimPlatinum</h3><p>Visit the SimPlatinum website to browse destinations and plans. It works on phones, tablets and computers.</p></div><a className="button button-gold" href={simPlatinumUrl} target="_blank" rel="noopener noreferrer">Open SimPlatinum <ExternalLink size={16}/></a></div>
  </div></section>
  <section className="soft-band"><div className="container"><h2>SimPlatinum is run as its own platform.</h2><p>It has its own website, customer accounts and secure checkout, and the links on this page take you straight to it.</p><Link to="/about">Learn more about the company <ArrowUpRight size={16}/></Link></div></section>
 </>;
}
