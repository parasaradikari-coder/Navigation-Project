import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Link } from 'react-router-dom';

// ─────────────────────────────────────────────
// TYPESCRIPT INTERFACES
// ─────────────────────────────────────────────

interface StatCardProps {
  number: string;
  label: string;
}

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

interface HeroProps {
  label: string;
  title: string;
  highlight: string;
  subtitle: string;
  ctaText?: string;
  ctaTo?: string;
}

interface InventorData {
  initials: string;
  name: string;
  role: string;
  bio: string;
}

interface ImpactArea {
  icon: string;
  title: string;
  description: string;
}

// ─────────────────────────────────────────────
// TYPESCRIPT UTILITY FUNCTIONS
// ─────────────────────────────────────────────

const formatStat = (raw: string): string => raw.trim().toUpperCase();

const sortEventsByYear = (events: TimelineEvent[]): TimelineEvent[] =>
  [...events].sort((a, b) => parseInt(a.year) - parseInt(b.year));

const formatInventorCredit = (inventor: InventorData): string =>
  `${inventor.name} — ${inventor.role}`;

const filterImpactAreas = (areas: ImpactArea[], keyword: string): ImpactArea[] =>
  keyword ? areas.filter(a => a.title.toLowerCase().includes(keyword.toLowerCase())) : areas;

const buildHeroTitle = (title: string, highlight: string): string =>
  `${title} ${highlight}`;

// ─────────────────────────────────────────────
// COMPONENT: NAVBAR
// ─────────────────────────────────────────────

const Navbar: React.FC = () => (
  <nav className="site-nav">
    <NavLink to="/" className="brand">Smartphone</NavLink>
    <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''} end>Home</NavLink>
    <NavLink to="/inventor" className={({ isActive }) => isActive ? 'active' : ''}>Inventor</NavLink>
    <NavLink to="/importance" className={({ isActive }) => isActive ? 'active' : ''}>Importance</NavLink>
  </nav>
);

// ─────────────────────────────────────────────
// COMPONENT: HERO (split layout with phone mockup)
// ─────────────────────────────────────────────

const Hero: React.FC<HeroProps> = ({ label, title, highlight, subtitle, ctaText, ctaTo }) => {
  const fullTitle = buildHeroTitle(title, highlight);
  console.log('Rendering hero:', fullTitle);

  return (
    <div className="hero">
      <div className="hero-text">
        <div className="hero-label">{label}</div>
        <h1>{title} <span>{highlight}</span></h1>
        <p>{subtitle}</p>
        {ctaText && ctaTo && (
          <Link to={ctaTo} className="hero-btn">{ctaText}</Link>
        )}
      </div>
      <div className="hero-visual">
        <div className="phone-mockup">
          <div className="phone-notch" />
          <div className="phone-screen">
            <div className="phone-stat">6.8B</div>
            <div className="phone-label">Users Worldwide</div>
            <div className="phone-divider" />
            <div className="phone-stat" style={{ fontSize: '2rem' }}>2007</div>
            <div className="phone-label">iPhone Launch</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// COMPONENT: STAT CARD
// ─────────────────────────────────────────────

const StatCard: React.FC<StatCardProps> = ({ number, label }) => (
  <div className="stat-card">
    <div className="stat-number">{formatStat(number)}</div>
    <div className="stat-label">{label}</div>
  </div>
);

// ─────────────────────────────────────────────
// COMPONENT: TIMELINE (alternating left/right)
// ─────────────────────────────────────────────

const Timeline: React.FC<{ events: TimelineEvent[] }> = ({ events }) => {
  const sorted = sortEventsByYear(events);
  return (
    <div className="timeline">
      <div className="timeline-line" />
      {sorted.map((event, index) => (
        <div className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`} key={index}>
          <div className="timeline-card">
            <div className="timeline-year">{event.year}</div>
            <h4>{event.title}</h4>
            <p>{event.description}</p>
          </div>
          <div className="timeline-dot" />
        </div>
      ))}
    </div>
  );
};

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────

const timelineEvents: TimelineEvent[] = [
  {
    year: '1973',
    title: 'First Mobile Phone Call',
    description: 'Martin Cooper of Motorola makes the first handheld cellular phone call using the DynaTAC prototype, a device weighing 2.5 pounds.',
  },
  {
    year: '1992',
    title: 'IBM Simon — First Smartphone',
    description: 'IBM unveils the Simon Personal Communicator, the first device to combine a phone with PDA features including a touchscreen, email, and apps.',
  },
  {
    year: '2000',
    title: 'Camera Phones Arrive',
    description: 'Sharp releases the J-SH04 in Japan — the first mass-market phone with a built-in camera, forever changing photography and social sharing.',
  },
  {
    year: '2007',
    title: 'Apple Releases the iPhone',
    description: 'Steve Jobs unveils the original iPhone, combining phone, iPod, and internet into one touchscreen device, redefining the entire industry.',
  },
  {
    year: '2008',
    title: 'Android Launches',
    description: 'The HTC Dream becomes the first Android phone, introducing Google\'s open-source OS and sparking a global smartphone platform war.',
  },
  {
    year: '2024',
    title: 'AI-Powered Smartphones',
    description: 'On-device AI becomes standard, with smartphones capable of real-time translation, generative image editing, and personal AI assistants.',
  },
];

const inventors: InventorData[] = [
  {
    initials: 'MC',
    name: 'Martin Cooper',
    role: 'Inventor of the Handheld Mobile Phone',
    bio: 'An engineer at Motorola, Martin Cooper made the world\'s first handheld cellular phone call on April 3, 1973. His vision was personal, portable communication — one phone per person. His DynaTAC design laid the hardware groundwork for everything that followed.',
  },
  {
    initials: 'SJ',
    name: 'Steve Jobs',
    role: 'Co-creator of the iPhone',
    bio: 'Steve Jobs and Apple\'s team revolutionized what a smartphone could be. The 2007 iPhone replaced physical keyboards with a multitouch display, introduced the App Store ecosystem, and set the design language that virtually every smartphone still follows today.',
  },
  {
    initials: 'AR',
    name: 'Andy Rubin',
    role: 'Creator of Android OS',
    bio: 'Andy Rubin co-founded Android Inc. in 2003, which Google acquired in 2005. His goal was to build a smarter, open mobile OS. Android now powers over 70% of all smartphones globally, making it the most widely used mobile OS in history.',
  },
];

const impactAreas: ImpactArea[] = [
  { icon: '📸', title: 'Photography & Media', description: 'Smartphones put a high-quality camera in every pocket, democratizing photography. Today over 1.4 trillion photos are taken annually on phones.' },
  { icon: '💳', title: 'Mobile Payments', description: 'Apple Pay, Google Pay, and mobile banking have transformed commerce. In many countries smartphones have replaced wallets entirely.' },
  { icon: '🗺️', title: 'Navigation & Maps', description: 'GPS-enabled smartphones eliminated paper maps, making real-time navigation and traffic updates universal for billions of people.' },
  { icon: '🎓', title: 'Mobile Learning', description: 'Apps like Duolingo, Khan Academy, and Coursera have placed world-class education in the hands of anyone with a smartphone.' },
  { icon: '🏥', title: 'Mobile Health', description: 'Heart rate monitors, sleep trackers, mental health apps, and telemedicine platforms have turned smartphones into personal health tools.' },
  { icon: '🌍', title: 'Global Connectivity', description: 'For billions in developing nations, a smartphone is their first and only computer, enabling access to banking, markets, and education.' },
];

// ─────────────────────────────────────────────
// PAGE: HOME
// ─────────────────────────────────────────────

const Home: React.FC = () => (
  <>
    <Hero
      label="Most Personal Device Ever Created"
      title="The"
      highlight="Smartphone"
      subtitle="From a 2.5-pound brick to a supercomputer in your pocket — the smartphone is the fastest-adopted technology in human history."
      ctaText="Meet the Inventors"
      ctaTo="/inventor"
    />
    <div className="stat-grid">
      <StatCard number="6.8B" label="Smartphones in Use" />
      <StatCard number="1973" label="First Mobile Call" />
      <StatCard number="3.5H" label="Daily Screen Time" />
      <StatCard number="1.4T" label="Photos Taken Yearly" />
    </div>
    <div className="section">
      <div className="section-label">A Brief History</div>
      <h2>From Brick to Supercomputer</h2>
      <p>The smartphone's evolution spans five decades of innovation — from Martin Cooper's first mobile call to AI-powered devices that understand natural language.</p>
      <Timeline events={timelineEvents} />
    </div>
    <footer className="site-footer">
      © {new Date().getFullYear()} Smartphone — A History. Built with React & TypeScript.
    </footer>
  </>
);

// ─────────────────────────────────────────────
// PAGE: INVENTOR
// ─────────────────────────────────────────────

const Inventor: React.FC = () => (
  <>
    <div className="page-hero">
      <div className="page-hero-inner">
        <div className="section-label">The Minds Behind the Device</div>
        <h1>The <span>Inventors</span></h1>
        <p>The smartphone was not built by one person. It is the product of visionaries in hardware, software, and design who each pushed the boundary of what a phone could be.</p>
      </div>
    </div>
    <div className="section">
      <div className="section-label">Key Figures</div>
      <h2>Pioneers Who Built the Future</h2>
      <p style={{ marginBottom: '3rem' }}>Three figures stand out — each contributing a foundational layer that made the modern smartphone possible.</p>
      {inventors.map((inventor, index) => (
        <div className="profile-card" key={index}>
          <div className="profile-avatar">{inventor.initials}</div>
          <div>
            <div className="subtitle">{formatInventorCredit(inventor)}</div>
            <h3>{inventor.name}</h3>
            <p>{inventor.bio}</p>
          </div>
        </div>
      ))}
    </div>
    <footer className="site-footer">
      © {new Date().getFullYear()} Smartphone — A History. Built with React & TypeScript.
    </footer>
  </>
);

// ─────────────────────────────────────────────
// PAGE: IMPORTANCE
// ─────────────────────────────────────────────

const Importance: React.FC = () => {
  const displayAreas = filterImpactAreas(impactAreas, '');
  return (
    <>
      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="section-label">Why It Matters</div>
          <h1>The Smartphone's <span>Impact</span></h1>
          <p>No consumer device has been adopted faster or integrated more deeply into daily life. The smartphone is an extension of the human mind.</p>
        </div>
      </div>
      <div className="stat-grid">
        <StatCard number="70%" label="Access Internet via Phone" />
        <StatCard number="$500B" label="App Store Economy" />
        <StatCard number="85%" label="Adults Own a Smartphone" />
        <StatCard number="5G" label="Next Era of Connectivity" />
      </div>
      <div className="section">
        <div className="section-label">Areas of Impact</div>
        <h2>How the Smartphone Changed Everything</h2>
        <p style={{ marginBottom: '3rem' }}>The smartphone collapsed dozens of separate devices into one, then created entirely new behaviors and industries.</p>
        <div className="impact-grid">
          {displayAreas.map((area, index) => (
            <div className="impact-card" key={index}>
              <div className="impact-icon">{area.icon}</div>
              <h4>{area.title}</h4>
              <p>{area.description}</p>
            </div>
          ))}
        </div>
      </div>
      <footer className="site-footer">
        © {new Date().getFullYear()} Smartphone — A History. Built with React & TypeScript.
      </footer>
    </>
  );
};

// ─────────────────────────────────────────────
// ROOT APP
// ─────────────────────────────────────────────

const App: React.FC = () => (
  <Router>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/inventor" element={<Inventor />} />
      <Route path="/importance" element={<Importance />} />
    </Routes>
  </Router>
);

export default App;