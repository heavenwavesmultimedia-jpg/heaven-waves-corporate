// Editable wording and photos of the CORPORATE website (www.heavenwavesmultimedia.com).
// Each line: [section, key, label, original wording, kind, help]
// kind: 'text' one line, 'longtext' paragraph, 'url' web address, 'image' photo.

const G_CONTACT = 'Contact details'
const G_HOME = 'Home page'
const G_ABOUT = 'About page'
const G_PAGES = 'Page headings (Services, Portfolio, Broadcasting, Contact)'
const G_FOOTER = 'Footer and logo'

export const CORPORATE_ROWS = [
  [G_CONTACT, 'contact.phone1', 'Telephone 1', '+233 24 609 3380', 'text', 'Shown on the Contact page. Spaces are fine.'],
  [G_CONTACT, 'contact.phone2', 'Telephone 2', '+233 24 497 6109', 'text', 'Leave empty to hide it.'],
  [G_CONTACT, 'contact.email1', 'Email address 1 (enquiries are sent here)', 'admin@heavenwavesmultimedia.com', 'text', 'The Contact form sends enquiries to this address.'],
  [G_CONTACT, 'contact.email2', 'Email address 2', 'heavenwavesmultimedia@gmail.com', 'text', 'Leave empty to hide it.'],
  [G_CONTACT, 'contact.location', 'Physical location', 'Agona Bewadze, on the Kwanyako - Akraman Road', 'text'],
  [G_CONTACT, 'contact.postal', 'Postal address', 'P.O. Box SW 445, Agona Swedru, Central Region, Ghana', 'text'],
  [G_CONTACT, 'contact.gps', 'GhanaPost GPS address', 'CG-3320-2068', 'text'],
  [G_CONTACT, 'contact.mapUrl', 'Google Maps link', 'https://maps.app.goo.gl/mk7CNNAc9fFtjyHAA', 'url'],

  [G_HOME, 'home.hero.line1', 'Main heading, first line', 'Ideas. Media.', 'text'],
  [G_HOME, 'home.hero.line2', 'Main heading, second line (gold)', 'Technology. Impact.', 'text'],
  [G_HOME, 'home.hero.description', 'Paragraph under the main heading', 'We bring creative thinking, media production and digital technology together to help businesses, institutions and brands communicate, connect and create meaningful experiences.', 'longtext'],
  [G_HOME, 'home.hero.noteTitle', 'Small highlight line', 'Creativity   |   Communication   |   Technology', 'text'],
  [G_HOME, 'home.hero.noteText', 'Small line under the highlight', 'A broader multimedia and digital technology company.', 'text'],
  [G_HOME, 'home.hero.image', 'Main photo on the Home page', '', 'image', 'Leave empty to keep the built-in photo. Use a wide, high quality picture.'],
  [G_HOME, 'home.about.heading', 'About section heading', 'Creative media and technology,', 'text'],
  [G_HOME, 'home.about.accent', 'About section heading, gold part', 'working together.', 'text'],
  [G_HOME, 'home.about.p1', 'About section, first paragraph', 'Heaven Waves Multimedia is a multimedia and digital technology company based in the Central Region of Ghana, serving businesses, institutions and brands. We combine creative media production with digital development to deliver visual communication and practical digital experiences.', 'longtext'],
  [G_HOME, 'home.about.p2', 'About section, second paragraph', 'From brand storytelling and visual media to websites, mobile applications and software platforms, we work to turn ideas into engaging and functional solutions.', 'longtext'],
  [G_HOME, 'home.vision.lead', 'Vision (white part)', 'To be a leading creative and digital technology partner in Ghana and across Africa, empowering businesses and institutions to connect with audiences through', 'longtext'],
  [G_HOME, 'home.vision.accent', 'Vision (gold part)', 'impactful storytelling', 'text'],
  [G_HOME, 'home.vision.tail', 'Vision (white ending)', 'and innovative software solutions.', 'text'],
  [G_HOME, 'home.mission.lead', 'Mission (white part)', 'To deliver high-quality multimedia content and custom digital platforms that help organisations', 'longtext'],
  [G_HOME, 'home.mission.accent', 'Mission (gold part)', 'stand out, operate efficiently and grow in a digital-first world.', 'text'],
  [G_HOME, 'home.contact.heading', 'Contact banner heading', 'Have an idea worth', 'text'],
  [G_HOME, 'home.contact.accent', 'Contact banner heading, gold part', 'bringing to life?', 'text'],
  [G_HOME, 'home.contact.text', 'Contact banner paragraph', 'Talk to Heaven Waves Multimedia about your next creative or digital project.', 'longtext'],

  [G_ABOUT, 'about.hero.text', 'Paragraph under the page title', 'A multimedia and digital technology company bringing creative production and digital development together.', 'longtext'],
  [G_ABOUT, 'about.identity.p1', 'Our identity, first paragraph', 'Heaven Waves Multimedia is a multimedia and digital technology company based in the Central Region of Ghana, serving businesses, institutions and brands nationwide and beyond. Our work brings creative communication and technology together to help organisations tell compelling stories, reach audiences and build useful digital experiences.', 'longtext'],
  [G_ABOUT, 'about.identity.p2', 'Our identity, second paragraph', 'We work across two closely connected areas: creative media production and digital development. This combination allows us to support projects that need strong visual communication as well as functional digital platforms. From developing a brand story or producing visual content to building a website, mobile application or tailored software platform, our focus is on turning ideas into engaging and practical outcomes.', 'longtext'],
  [G_ABOUT, 'about.panel.title', 'Highlight box title', 'Ideas. Media. Technology. Impact.', 'text'],
  [G_ABOUT, 'about.panel.text', 'Highlight box text', 'Connecting people. Empowering ideas. Creating experiences.', 'text'],
  [G_ABOUT, 'about.whatwedo.p1', 'What we do, first paragraph', 'Our work includes website, application and software development; video and film production; animation and motion design; photography and graphic design; audio and podcast production; and creative strategy and digital distribution.', 'longtext'],
  [G_ABOUT, 'about.whatwedo.p2', 'What we do, second paragraph', 'These areas allow us to support organisations at different stages—from shaping an idea and planning a project to creating the media or digital product and preparing it for delivery to its intended audience.', 'longtext'],
  [G_ABOUT, 'about.vision', 'Our vision', 'To be a leading creative and digital technology partner in Ghana and across Africa, empowering businesses and institutions to connect with audiences through impactful storytelling and innovative software solutions.', 'longtext'],
  [G_ABOUT, 'about.mission', 'Our mission', 'To deliver high-quality multimedia content and custom digital platforms that help organisations stand out, operate efficiently and grow in a digital-first world.', 'longtext'],
  [G_ABOUT, 'about.commitment', 'Our commitment', 'Heaven Waves Multimedia is committed to bringing ideas, media and technology together in ways that help organisations communicate clearly and create meaningful experiences. We aim to approach each engagement with creativity, professionalism, integrity and care for the quality of the final work.', 'longtext'],

  [G_PAGES, 'services.hero.text', 'Services page: paragraph under the title', 'Creative production, digital development and communication services for businesses, institutions and brands.', 'longtext'],
  [G_PAGES, 'portfolio.hero.text', 'Portfolio page: paragraph under the title', 'A collective view of Heaven Waves Multimedia’s work across media, creative communication and digital technology.', 'longtext'],
  [G_PAGES, 'portfolio.soon.title', 'Portfolio page: “coming soon” heading', 'Project showcases are coming soon.', 'text'],
  [G_PAGES, 'portfolio.soon.text', 'Portfolio page: “coming soon” text', 'These categories show the kinds of work we do. Project details will be added as they are approved.', 'longtext'],
  [G_PAGES, 'broadcasting.hero.text', 'Broadcasting page: paragraph under the title', 'The broadcasting platform within the Heaven Waves Multimedia family.', 'longtext'],
  [G_PAGES, 'broadcasting.url', 'Broadcasting page: link to the TV & Radio website', 'https://tv.heavenwavesmultimedia.com', 'url', 'Where the Heaven Waves TV and Radio buttons lead.'],
  [G_PAGES, 'contact.hero.text', 'Contact page: paragraph under the title', 'Contact Heaven Waves Multimedia for enquiries, project discussions and collaboration.', 'longtext'],
  [G_PAGES, 'contact.intro', 'Contact page: welcome paragraph', 'Reach our team by telephone, email or visit our location in Agona Bewadze.', 'longtext'],

  [G_FOOTER, 'footer.tagline', 'Footer description', 'Ideas, media and digital experiences under one corporate identity.', 'text'],
  [G_FOOTER, 'site.logo', 'Logo (top of every page)', '', 'image', 'Leave empty to keep the built-in logo. Use a PNG with a transparent background.'],
]
