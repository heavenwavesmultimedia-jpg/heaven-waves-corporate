export const siteConfig = {
  name: 'Heaven Waves Multimedia',
  domain: 'heavenwavesmultimedia.com',
  broadcastingUrl: (import.meta.env.VITE_BROADCASTING_URL || '').trim(),
  connectivityUrl: (import.meta.env.VITE_CONNECTIVITY_URL || '').trim(),
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL || '').trim(),
};

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Broadcasting', to: '/broadcasting' },
  { label: 'Connectivity', to: '/connectivity' },
  { label: 'Contact', to: '/contact' },
];