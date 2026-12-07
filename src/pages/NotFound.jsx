import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
export default function NotFound(){return <section className="not-found"><div className="container"><span>404</span><h1>This page is not here.</h1><p>The page may have moved or the address may be incorrect.</p><Link className="button button-gold" to="/"><ArrowLeft size={16}/> Return home</Link></div></section>;}
