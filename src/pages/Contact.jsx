import React from 'react';
import { Mail, MapPin, ArrowUpRight, Send, MessageSquare, Phone, Navigation, MapPinned } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { siteConfig } from '../config/site.js';
import { useContent } from '../content/SiteContent.jsx';
import { openEmail, mailtoUrl, gmailUrl } from '../content/emailLink.js';


export default function Contact() {
 const c = useContent();
 const mapUrl = c('contact.mapUrl');
 const enquiryRecipient = siteConfig.contactEmail || c('contact.email1') || 'admin@heavenwavesmultimedia.com';
 const publicEmails = [c('contact.email1'), c('contact.email2')].filter(Boolean);
 const phones = [c('contact.phone1'), c('contact.phone2')].filter(Boolean);
 const [status,setStatus]=React.useState('');
 const [sent,setSent]=React.useState(null);
 function submit(e){
  e.preventDefault();
  const fd=new FormData(e.currentTarget);
  const name=String(fd.get('name')||'').trim();
  const reply=String(fd.get('email')||'').trim();
  const subject=String(fd.get('subject')||'General enquiry').trim();
  const message=String(fd.get('message')||'').trim();
  if(!name||!reply||!message){setStatus('Please complete your name, email address and message.');return;}
  const body=`Name: ${name}\nReply email: ${reply}\nTelephone: ${String(fd.get('telephone')||'').trim()}\n\n${message}`;
  const mail={to:enquiryRecipient,subject,body};
  openEmail(mail);
  setSent(mail);
  setStatus(`Your email should open with the enquiry addressed to ${enquiryRecipient}. Please press Send there. Nothing is sent until you do.`);
 }
 return <>
  <section className="page-hero"><div className="container"><div className="eyebrow eyebrow-hero"><span className="eyebrow-line"/> GET IN TOUCH</div><h1>Let's start a <em>conversation.</em></h1><p>{c('contact.hero.text')}</p><div className="breadcrumb">Home <span>/</span> Contact</div></div></section>
  <section className="section-pad"><div className="container contact-layout"><div className="contact-copy"><SectionHeading eyebrow="CONNECT WITH THE COMPANY" title="We would be glad" accent="to hear from you."/><p className="large-copy">{c('contact.intro')}</p>
    <div className="contact-detail"><span><Phone/></span><div><small>TELEPHONE</small>{phones.map(p=><strong key={p}><a href={`tel:${p.replace(/[^0-9+]/g,'')}`}>{p}</a></strong>)}</div></div>
    <div className="contact-detail"><span><Mail/></span><div><small>EMAIL</small>{publicEmails.map(address=><strong key={address}><a href={`mailto:${address}`}>{address}</a></strong>)}</div></div>
    <div className="contact-detail"><span><MapPin/></span><div><small>PHYSICAL LOCATION</small><strong>{c('contact.location')}</strong></div></div>
    <div className="contact-detail"><span><Navigation/></span><div><small>POSTAL ADDRESS</small><strong>{c('contact.postal')}</strong></div></div>
    <div className="contact-detail"><span><MapPinned/></span><div><small>GHANAPOST GPS</small><strong>{c('contact.gps')}</strong></div></div>
    <a className="button button-dark contact-map-link" href={mapUrl} target="_blank" rel="noreferrer">Open our location in Google Maps <ArrowUpRight size={16}/></a>
    <div className="map-frame"><iframe title="Heaven Waves Multimedia location map" src={`https://www.google.com/maps?output=embed&q=${encodeURIComponent(c('contact.gps'))}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/><a href={mapUrl} target="_blank" rel="noreferrer">View the supplied Google Maps pin <ArrowUpRight size={14}/></a></div>
  </div>
  <form className="contact-form" onSubmit={submit}><div className="form-heading"><span><MessageSquare/></span><div><small>BUSINESS ENQUIRY</small><h2>Tell us about your project</h2></div></div><label>Your name<input name="name" autoComplete="name" required placeholder="Enter your name"/></label><label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label><label>Telephone (optional)<input name="telephone" type="tel" autoComplete="tel" placeholder="Your contact number"/></label><label>Subject<input name="subject" placeholder="What is your enquiry about?"/></label><label>Message<textarea name="message" rows="5" required placeholder="Tell us what you need, such as a website, a video, an app or a campaign."/></label><button className="button button-dark" type="submit">Send your enquiry <Send size={16}/></button>{status&&<p className="form-status" role="status">{status}{sent&&<> Nothing opened? <a href={gmailUrl(sent)} target="_blank" rel="noopener noreferrer">Open Gmail</a> or <a href={mailtoUrl(sent)}>use your email app</a>.</>}</p>}<small className="form-note">Pressing the button opens your email (Gmail on a computer) with your message ready to send to {enquiryRecipient}. Prefer to talk? Call us on {phones[0]}. We will respond to your enquiry as soon as possible.</small></form></div></section>
 </>;
}