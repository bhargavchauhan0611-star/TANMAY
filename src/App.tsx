import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Camera,
  Film,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  COLLABORATION_TYPES,
  CONTACT_INFO,
  INTERESTS,
  PORTFOLIO_ITEMS,
  SELECTED_PROJECTS,
  SERVICES,
  type PortfolioCategory,
  type PortfolioMediaItem,
} from './data/portfolioData';
import './App.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'What I Do', href: '#what-i-do' },
  { label: 'Experience', href: '#experience' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Modelling & Fashion',
  'Commercial & Brand Campaigns',
  'On-Camera & UGC',
  'Personal Branding & Creative Work',
];

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<PortfolioMediaItem | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    collaborationType: COLLABORATION_TYPES[0],
    description: '',
    budget: '',
  });

  const filteredPortfolio =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Collaboration Enquiry: ${formData.collaborationType} — ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCompany / Brand: ${formData.company || 'N/A'}\nType of Collaboration: ${formData.collaborationType}\nEstimated Budget: ${formData.budget || 'Not specified'}\n\nProject Description:\n${formData.description}`
    );
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    setFormSubmitted(true);
  };

  return (
    <div className="page-wrapper">
      {/* Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#home" className="brand-mark">
            <span className="brand-dot" aria-hidden="true" />
            <span>Tanmay Thakkar</span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a href="#contact" className="btn btn-primary btn-sm">
              Have a Story to Tell?
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="mobile-nav-drawer" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* SECTION 1 — HOME / HERO */}
        <section id="home" className="hero-section">
          <div className="container hero-grid">
            <div>
              <p className="hero-identity">
                Personal Branding Strategist | Model | Actor | Content Creator
              </p>
              <h1 className="hero-headline">A little strategy. A lot of creativity.</h1>
              <p className="hero-intro">
                Hey, I&apos;m Tanmay Thakkar — a marketing-minded creative exploring the
                intersection of personal branding, content creation, modelling and
                storytelling.
              </p>
              <p className="hero-intro">
                With 2.5+ years of experience across brand marketing, content production
                and on-camera campaigns, I enjoy turning ideas into meaningful brand
                experiences.
              </p>
              <p className="hero-intro">
                Currently working as a Growth &amp; Marketing Strategist at JunoHub
                Creative Collective, managing its Creative Collective vertical, while
                building my own journey across personal branding and creative projects.
              </p>

              <div className="hero-ctas">
                <a href="#contact" className="btn btn-primary">
                  Have a Story to Tell?
                  <ArrowUpRight size={17} />
                </a>
                <a href="#portfolio" className="btn btn-secondary">
                  Explore My Work
                </a>
              </div>

              <div className="hero-meta-row">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={16} />
                  {CONTACT_INFO.location}
                </span>
                <div className="social-links-row">
                  <a
                    href={CONTACT_INFO.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="social-link"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                    Instagram
                  </a>
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="social-link"
                  >
                    <MessageCircle size={16} />
                    WhatsApp
                  </a>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="social-link">
                    <Mail size={16} />
                    Email
                  </a>
                </div>
              </div>
            </div>

            <div className="media-frame hero-portrait-frame">
              <div className="media-placeholder">
                <Camera size={32} strokeWidth={1.6} />
                <div className="media-placeholder-title">Hero Portrait / Campaign Photo</div>
                <div className="media-placeholder-sub">
                  Ready for Tanmay&apos;s primary headshot or editorial portrait
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — ABOUT ME */}
        <section id="about" className="section section-beige">
          <div className="container about-grid">
            <div className="media-frame about-photo-frame">
              <div className="media-placeholder">
                <Camera size={30} strokeWidth={1.6} />
                <div className="media-placeholder-title">About Portrait</div>
                <div className="media-placeholder-sub">
                  Candid or studio portrait photograph
                </div>
              </div>
            </div>

            <div className="about-copy">
              <span className="eyebrow eyebrow-pill">About Me</span>
              <h2 className="section-title">
                Behind the camera, in front of it, and everywhere in between.
              </h2>
              <p>
                I&apos;m someone who enjoys creativity, communication, marketing and
                meeting new people.
              </p>
              <p>
                My journey has allowed me to explore different sides of the industry —
                from working with brands and appearing in promotional campaigns to
                understanding how businesses communicate their value.
              </p>
              <p>
                I enjoy being on camera, creating ideas, exploring new experiences and
                connecting people with opportunities.
              </p>
              <p>Today, I&apos;m bringing those experiences together to build something of my own.</p>

              <div className="details-grid">
                <div>
                  <div className="detail-item-label">Name</div>
                  <div className="detail-item-value">Tanmay Thakkar</div>
                </div>
                <div>
                  <div className="detail-item-label">Location</div>
                  <div className="detail-item-value">Vadodara, Gujarat</div>
                </div>
                <div>
                  <div className="detail-item-label">Languages</div>
                  <div className="detail-item-value">Gujarati, Hindi and English</div>
                </div>
                <div>
                  <div className="detail-item-label">Experience</div>
                  <div className="detail-item-value">2.5+ years</div>
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <div className="detail-item-label">Current Role</div>
                  <div className="detail-item-value">
                    Growth &amp; Marketing Strategist — Managing Creative Collective at
                    JunoHub
                  </div>
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <div className="detail-item-label">Interests</div>
                  <div className="detail-item-value">
                    Fitness, travelling, public speaking, creativity and exploring new
                    experiences
                  </div>
                </div>
              </div>

              <a href="#portfolio" className="btn btn-primary">
                View Selected Work
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 3 — WHAT I DO */}
        <section id="what-i-do" className="section">
          <div className="container">
            <span className="eyebrow">What I Do</span>
            <h2 className="section-title">Strategy, presence, and storytelling.</h2>
            <p className="section-subtitle">
              Three focused areas where marketing thinking meets on-camera execution.
            </p>

            <div className="services-grid">
              {SERVICES.map((service) => (
                <article key={service.number} className="service-card">
                  <div>
                    <span className="service-number">{service.number}</span>
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.description}</p>
                  </div>
                  {service.note && <div className="service-note">{service.note}</div>}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4 — EXPERIENCE */}
        <section id="experience" className="section section-lavender-tint">
          <div className="container">
            <span className="eyebrow">Experience</span>
            <h2 className="section-title">Roles &amp; brand collaborations.</h2>

            <div className="experience-layout">
              <div className="current-role-card">
                <span className="role-badge">Current Position</span>
                <h3>JunoHub Creative Collective</h3>
                <div className="current-role-sub">
                  Growth &amp; Marketing Strategist — Managing Creative Collective
                </div>
                <p>
                  Working across growth and marketing strategy while managing the Creative
                  Collective vertical at JunoHub. Focus areas include developing a curated
                  creative ecosystem, connecting creative talent with opportunities,
                  building collaborations, supporting community development and driving
                  growth initiatives.
                </p>
              </div>

              <div>
                <h3 className="projects-list-header">Selected Professional Projects</h3>
                <div className="projects-table">
                  {SELECTED_PROJECTS.map((project) => (
                    <div key={project.brand} className="project-row">
                      <div className="project-brand">{project.brand}</div>
                      <div className="project-work">{project.work}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5 — PORTFOLIO / SELECTED WORK */}
        <section id="portfolio" className="section">
          <div className="container">
            <span className="eyebrow">Portfolio / Selected Work</span>
            <h2 className="section-title">Campaigns, shoots &amp; on-camera work.</h2>
            <p className="section-subtitle">
              A curated look across modelling, commercial brand campaigns, UGC reels, and
              personal branding projects.
            </p>

            <div className="filter-bar" role="tablist" aria-label="Portfolio categories">
              {PORTFOLIO_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="portfolio-grid">
              {filteredPortfolio.map((item) => (
                <article
                  key={item.id}
                  className="portfolio-card"
                  onClick={() => setLightboxItem(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxItem(item);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open ${item.title}`}
                >
                  <div className="portfolio-thumb">
                    <span className="portfolio-media-badge">
                      {item.mediaType === 'video' ? (
                        <>
                          <Film size={12} /> Video
                        </>
                      ) : (
                        <>
                          <Camera size={12} /> Photo
                        </>
                      )}
                    </span>
                    {item.src ? (
                      item.mediaType === 'video' ? (
                        <video src={item.src} muted playsInline preload="metadata" />
                      ) : (
                        <img src={item.src} alt={item.title} loading="lazy" />
                      )
                    ) : (
                      <div className="media-placeholder">
                        {item.mediaType === 'video' ? (
                          <Film size={26} strokeWidth={1.6} />
                        ) : (
                          <Camera size={26} strokeWidth={1.6} />
                        )}
                        <div className="media-placeholder-title">{item.placeholderLabel}</div>
                      </div>
                    )}
                  </div>
                  <div className="portfolio-card-body">
                    <div className="portfolio-card-cat">{item.category}</div>
                    <h3 className="portfolio-card-title">{item.title}</h3>
                    <p className="portfolio-card-desc">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6 — PERSONALITY / BEYOND WORK */}
        <section id="beyond-work" className="section section-beige">
          <div className="container">
            <span className="eyebrow eyebrow-pill">Beyond Work</span>
            <h2 className="section-title">More than just work.</h2>
            <p className="section-subtitle">
              Outside of campaigns and strategy, these are the spaces and experiences that
              keep ideas fresh.
            </p>

            <div className="beyond-grid">
              <div className="interests-list">
                {INTERESTS.map((interest) => (
                  <div key={interest} className="interest-pill">
                    <span className="interest-dot" aria-hidden="true" />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>

              <div className="candid-collage">
                <div className="media-frame candid-frame">
                  <div className="media-placeholder">
                    <Camera size={24} strokeWidth={1.6} />
                    <div className="media-placeholder-title">Lifestyle Photo 1</div>
                  </div>
                </div>
                <div className="media-frame candid-frame">
                  <div className="media-placeholder">
                    <Camera size={24} strokeWidth={1.6} />
                    <div className="media-placeholder-title">Lifestyle Photo 2</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 — EDUCATION & QUALIFICATIONS */}
        <section id="education" className="section">
          <div className="container">
            <span className="eyebrow">Education &amp; Qualifications</span>
            <h2 className="section-title">Academic foundation.</h2>

            <div className="education-card">
              <h3 className="education-degree">
                Bachelor of Business Administration (BBA)
              </h3>
              <p className="education-school">
                The Maharaja Sayajirao University of Baroda (MSU)
              </p>
              <div className="education-meta">
                Major: Marketing &nbsp;·&nbsp; Location: Vadodara, Gujarat, India
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8 — CONTACT / WORK WITH ME */}
        <section id="contact" className="section section-lavender-tint">
          <div className="container">
            <span className="eyebrow eyebrow-pill">Contact / Work With Me</span>
            <h2 className="section-title">Have a Story to Tell?</h2>
            <p className="section-subtitle">
              Let&apos;s create something worth remembering. Reach out directly or share
              your project details below.
            </p>

            <div className="contact-grid">
              <div>
                <div className="contact-cards">
                  <a href={`mailto:${CONTACT_INFO.email}`} className="contact-info-card">
                    <div className="contact-icon-box">
                      <Mail size={20} />
                    </div>
                    <div>
                      <div className="contact-label">Email</div>
                      <div className="contact-value">{CONTACT_INFO.email}</div>
                    </div>
                  </a>

                  <a
                    href={CONTACT_INFO.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-info-card"
                  >
                    <div className="contact-icon-box">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                    </div>
                    <div>
                      <div className="contact-label">Instagram</div>
                      <div className="contact-value">@_tanmaythakkar</div>
                    </div>
                  </a>

                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-info-card"
                  >
                    <div className="contact-icon-box">
                      <MessageCircle size={20} />
                    </div>
                    <div>
                      <div className="contact-label">WhatsApp</div>
                      <div className="contact-value">{CONTACT_INFO.whatsappDisplay}</div>
                    </div>
                  </a>
                </div>

                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <MessageCircle size={18} />
                  Book a Quick Chat
                </a>
              </div>

              <form className="enquiry-form" onSubmit={handleFormSubmit}>
                <div className="form-grid">
                  <div className="form-grid form-grid-2">
                    <div className="form-group">
                      <label htmlFor="name" className="form-label">
                        Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        className="form-input"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email" className="form-label">
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        className="form-input"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="form-grid form-grid-2">
                    <div className="form-group">
                      <label htmlFor="phone" className="form-label">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        className="form-input"
                        placeholder="+91 ..."
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="company" className="form-label">
                        Company / Brand
                      </label>
                      <input
                        id="company"
                        type="text"
                        className="form-input"
                        placeholder="Optional"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="form-grid form-grid-2">
                    <div className="form-group">
                      <label htmlFor="collab-type" className="form-label">
                        Type of Collaboration *
                      </label>
                      <select
                        id="collab-type"
                        className="form-select"
                        value={formData.collaborationType}
                        onChange={(e) =>
                          setFormData({ ...formData, collaborationType: e.target.value })
                        }
                      >
                        {COLLABORATION_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="budget" className="form-label">
                        Estimated Budget (Optional)
                      </label>
                      <input
                        id="budget"
                        type="text"
                        className="form-input"
                        placeholder="e.g. ₹15,000 - ₹30,000"
                        value={formData.budget}
                        onChange={(e) =>
                          setFormData({ ...formData, budget: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="description" className="form-label">
                      Project Description *
                    </label>
                    <textarea
                      id="description"
                      required
                      className="form-textarea"
                      placeholder="Tell me about your brand, campaign, or idea..."
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Send Enquiry
                    <ArrowUpRight size={17} />
                  </button>

                  {formSubmitted && (
                    <div className="form-success" role="status">
                      Your email client has been opened with your enquiry details for{' '}
                      {CONTACT_INFO.email}. You can also reach out directly on WhatsApp.
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-inner">
            <div>
              <div className="footer-brand">Tanmay Thakkar</div>
              <div className="footer-tagline">
                Personal Branding Strategist | Model | Actor | Content Creator
              </div>
            </div>
            <div className="footer-links">
              <a href="#about" className="footer-link">
                About
              </a>
              <a href="#what-i-do" className="footer-link">
                What I Do
              </a>
              <a href="#experience" className="footer-link">
                Experience
              </a>
              <a href="#portfolio" className="footer-link">
                Portfolio
              </a>
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                Instagram
              </a>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                WhatsApp
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Tanmay Thakkar. All rights reserved.</span>
            <span>Vadodara, Gujarat, India</span>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="lightbox-backdrop"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close preview"
              onClick={() => setLightboxItem(null)}
            >
              <X size={20} />
            </button>
            <div className="lightbox-media">
              {lightboxItem.src ? (
                lightboxItem.mediaType === 'video' ? (
                  <video src={lightboxItem.src} controls autoPlay style={{ width: '100%', height: '100%' }} />
                ) : (
                  <img
                    src={lightboxItem.src}
                    alt={lightboxItem.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                )
              ) : (
                <div className="media-placeholder">
                  {lightboxItem.mediaType === 'video' ? (
                    <Film size={36} strokeWidth={1.6} />
                  ) : (
                    <Camera size={36} strokeWidth={1.6} />
                  )}
                  <div className="media-placeholder-title">
                    {lightboxItem.placeholderLabel}
                  </div>
                  <div className="media-placeholder-sub">
                    Media slot ready — add asset path in src/data/portfolioData.ts
                  </div>
                </div>
              )}
            </div>
            <div className="lightbox-body">
              <div className="portfolio-card-cat">{lightboxItem.category}</div>
              <h3 className="portfolio-card-title">{lightboxItem.title}</h3>
              <p className="portfolio-card-desc">{lightboxItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
