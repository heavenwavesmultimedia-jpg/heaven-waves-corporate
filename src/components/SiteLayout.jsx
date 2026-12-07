import React from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X, Globe2 } from 'lucide-react';
import { navigation, siteConfig } from '../config/site.js';
import { useContent } from '../content/SiteContent.jsx';

export default function SiteLayout() {
  const c = useContent();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const year = new Date().getFullYear();
  const location = useLocation();
  React.useEffect(() => { setMenuOpen(false); }, [location.pathname]);
  const isHome = location.pathname === '/';

  return <>
    <style>{`
      /* READABILITY: slightly larger small text, all pages */
      .utility-bar, .utility-right{ font-size:11px !important; }
      .eyebrow, .section-index, .family-card-meta, .visual-tag, .breadcrumb,
      .project-label, .platform-access small, .form-heading small,
      .structure-grid small, .service-detail-card small, .broadcast-service-grid small,
      .broadcast-brand-card small, .home-service-top small, .portfolio-art > span,
      .contact-detail small, .footer-column h3{ font-size:11.5px !important; }

      .section-heading > p, .intro-copy p, .body-copy, .home-about-copy p,
      .page-hero p, .home-contact p, .broadcast-cta-copy p{ font-size:15px !important; }

      .family-card p, .portfolio-preview-copy p, .about-panel p, .structure-grid p,
      .principle-list p, .service-detail-card p, .service-note p, .soft-band p,
      .project-info p, .showcase-grid p, .broadcast-service-grid p, .broadcast-brand-card p,
      .platform-access p, .home-service-card p, .value-card p, .home-process-grid p,
      .protection-note small, .footer-identity p{ font-size:14px !important; line-height:1.8 !important; }

      .service-detail-card li, .contact-detail em{ font-size:12.5px !important; }
      .contact-detail strong{ font-size:14px !important; }

      .hero-note strong{ font-size:13px !important; }
      .hero-note small{ font-size:12px !important; }

      .button, .action-link, .header-cta, .detail-link, .project-open,
      .portfolio-all-link a, .service-note a, .soft-band a, .home-services-link a{ font-size:13px !important; }

      .contact-form label{ font-size:12.5px !important; }
      .contact-form input, .contact-form textarea{ font-size:13.5px !important; }
      .form-note, .form-status{ font-size:11.5px !important; }

      .footer-column > a, .footer-column > span{ font-size:12.5px !important; }
      .footer-bottom-inner{ font-size:11.5px !important; }
    `}</style>
    {isHome && <style>{`
      @media (min-width: 1001px){
        .utility-bar .container{
          width:100% !important; max-width:none !important; margin:0 !important;
          padding-left:clamp(32px,10vw,180px) !important;
          padding-right:clamp(24px,3vw,56px) !important;
        }
        .site-header .header-inner{
          width:100% !important; max-width:none !important; margin:0 !important;
          padding-left:clamp(32px,10vw,180px) !important;
          padding-right:clamp(24px,3vw,56px) !important;
        }
        .home-hero .hero-production-image{
          -webkit-mask-image:linear-gradient(to right,transparent 0%,rgba(0,0,0,.55) 17%,#000 34%) !important;
                  mask-image:linear-gradient(to right,transparent 0%,rgba(0,0,0,.55) 17%,#000 34%) !important;
        }
      }
      @media (min-width: 761px) and (max-width: 1000px){
        .site-header .header-inner{ width:100% !important; max-width:none !important; margin:0 !important; padding-left:24px !important; padding-right:24px !important; }
        .home-hero .hero-production-image{
          -webkit-mask-image:linear-gradient(to right,transparent 0%,#000 28%) !important;
                  mask-image:linear-gradient(to right,transparent 0%,#000 28%) !important;
        }
      }
      @media (max-width: 760px){
        .home-hero .hero-production-image{
          -webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 30%) !important;
                  mask-image:linear-gradient(to bottom,transparent 0%,#000 30%) !important;
        }
      }
    `}</style>}
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="utility-bar">
      <div className="container utility-inner">
        <span>HEAVEN WAVES MULTIMEDIA · CORPORATE WEBSITE</span>
        <span className="utility-right"><Globe2 size={13}/> {siteConfig.domain}</span>
      </div>
    </div>
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand-lockup" to="/" aria-label="Heaven Waves Multimedia home">
          <img className="brand-logo-image" src={c('site.logo') || '/assets/heaven-waves-multimedia-logo.png'} alt="Heaven Waves Multimedia" />
        </Link>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(v => !v)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={`primary-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navigation.map(item => <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>{item.label}</NavLink>)}
          <Link className="header-cta" to="/contact">Let's Connect <ArrowUpRight size={16}/></Link>
        </nav>
      </div>
    </header>
    <main id="main"><Outlet/></main>
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-identity">
          <strong className="footer-company-name">HEAVEN WAVES MULTIMEDIA</strong>
          <p>{c('footer.tagline')}</p>
        </div>
        <div className="footer-column"><h3>Explore</h3>{navigation.slice(0,6).map(n=><Link key={n.to} to={n.to}>{n.label}</Link>)}</div>
        <div className="footer-column"><h3>Our Company</h3><Link to="/broadcasting">Heaven Waves TV & Radio</Link><Link to="/connectivity">SimPlatinum Travel eSIM</Link><Link to="/portfolio">Our portfolio</Link><Link to="/services">Our services</Link></div>
        <div className="footer-column footer-contact"><h3>Connect</h3><Link to="/contact">Contact the company <ArrowUpRight size={14}/></Link><span>{siteConfig.domain}</span></div>
      </div>
      <div className="footer-bottom"><div className="container footer-bottom-inner"><span>© {year} Heaven Waves Multimedia. All rights reserved.</span><span>Corporate website · Broadcasting · Connectivity</span></div></div>
    </footer>
  </>;
}