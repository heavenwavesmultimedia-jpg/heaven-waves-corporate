import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import SiteLayout from './components/SiteLayout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Portfolio from './pages/Portfolio.jsx';
import Broadcasting from './pages/Broadcasting.jsx';
import Connectivity from './pages/Connectivity.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import { SiteContentProvider } from './content/SiteContent.jsx';
import './styles.css';

function RouteEffects() {
  const location = useLocation();
  React.useEffect(() => {
    const titles = {
      '/': 'Heaven Waves Multimedia | Home',
      '/about': 'About Us | Heaven Waves Multimedia',
      '/services': 'Our Services | Heaven Waves Multimedia',
      '/portfolio': 'Our Portfolio | Heaven Waves Multimedia',
      '/broadcasting': 'Broadcasting | Heaven Waves Multimedia',
      '/connectivity': 'Connectivity | Heaven Waves Multimedia',
      '/contact': 'Contact | Heaven Waves Multimedia'
    };
    document.title = titles[location.pathname] || 'Heaven Waves Multimedia';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);
  return null;
}

function App() {
  return <SiteContentProvider><BrowserRouter>
    <RouteEffects />
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/broadcasting" element={<Broadcasting />} />
        <Route path="/connectivity" element={<Connectivity />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter></SiteContentProvider>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
