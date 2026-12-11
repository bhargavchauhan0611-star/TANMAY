import { useEffect, useState, type FormEvent } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LogoLoop from './components/LogoLoop';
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
  ABOUT_PHOTO,
  BRAND_LOGOS,
  BTS_VIDEOS,
  COLLABORATION_TYPES,
  CONTACT_INFO,
  HERO_PHOTOS,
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

function PolaroidImage({
  src,
  alt,
  label,
}: {
  src: string;
  alt: string;
  label: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className="polaroid-placeholder">
        <Camera size={20} strokeWidth={1.6} />
        <span style={{ fontSize: '0.72rem', fontWeight: 700, marginTop: 6 }}>
          {label}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="polaroid-photo"
      onError={() => setImgError(true)}
    />
  );
}

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<PortfolioMediaItem | null>(null);
  const [showWelcomePopup, setShowWelcomePopup] = useState(true);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      gsap.to('.polaroid-stage', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.editorial-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.experience-full-img', {
        yPercent: -5,
        ease: 'none',
        scrollTrigger: {
          trigger: '#experience',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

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
      `Collaboration Enquiry: ${formData.collaborationType} (${formData.name})`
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
            <span>TANMAY.THAKKAR</span>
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
            <a
              href="#contact"
              className="btn btn-primary"
              style={{ marginTop: 8, width: 'fit-content' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Have a Story to Tell?
            </a>
          </nav>
        )}
      </header>

      <main>
        {/* SECTION 1 — EDITORIAL 6-PHOTO POLAROID HERO */}
        <section id="home" className="editorial-hero">
          <div className="container">
            <div className="editorial-hero-top">
              <div>
                <p className="hero-identity" style={{ marginBottom: 6 }}>
                  Personal Branding Strategist | Model | Actor | Content Creator
                </p>
                <h1 className="hero-headline" style={{ marginBottom: 0 }}>
                  A little strategy. A lot of creativity.
                </h1>
              </div>

              <div className="hero-note-card">
                Notes from a creative
                <br />
                to brands &amp; storytellers.
              </div>
            </div>

            {/* 6-Photo Polaroid Collage (1 Main + 5 Pinned) */}
            <div className="polaroid-stage" aria-label="Tanmay Thakkar photo collage">
              <div className="polaroid-script-top">Behind the lens.</div>

              <div className="polaroid-main">
                <div className="polaroid-img-wrap">
                  <PolaroidImage
                    src={HERO_PHOTOS.main.src}
                    alt={HERO_PHOTOS.main.alt}
                    label={HERO_PHOTOS.main.label}
                  />
                </div>
                <div className="polaroid-script-bottom">In front of the world.</div>
              </div>

              {HERO_PHOTOS.pinned.map((photo, index) => (
                <div key={photo.src} className={`polaroid-pin pin-${index + 1}`}>
                  <span className="pushpin" aria-hidden="true" />
                  <div className="polaroid-img-wrap">
                    <PolaroidImage
                      src={photo.src}
                      alt={photo.alt}
                      label={photo.label}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Intro & CTAs */}
            <div className="editorial-hero-bottom">
              <div>
                <div className="hero-ctas" style={{ marginTop: 0 }}>
                  <a href="#contact" className="btn btn-primary">
                    Have a Story to Tell?
                    <ArrowUpRight size={17} />
                  </a>
                  <a href="#portfolio" className="btn btn-secondary">
                    Explore My Work
                  </a>
                </div>
                <div className="hero-meta-row" style={{ marginTop: 22, paddingTop: 18 }}>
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
                      Instagram
                    </a>
                    <a
                      href={CONTACT_INFO.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="social-link"
                    >
                      WhatsApp
                    </a>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="social-link">
                      Email
                    </a>
                  </div>
                </div>
              </div>

              <div className="hero-typewriter-box">
                Hey, I&apos;m Tanmay Thakkar. With 2.5+ years across brand marketing,
                content production, and on-camera campaigns, I turn ideas into
                meaningful brand experiences. Currently Growth &amp; Marketing Strategist
                at JunoHub Creative Collective.
              </div>
            </div>
          </div>
        </section>

        {/* BRAND LOGO LOOP */}
        <div style={{ padding: '36px 0', backgroundColor: '#FFFFFF' }}>
          <div className="logo-loop-label">Brands &amp; Collaborations</div>
          <LogoLoop
            logos={BRAND_LOGOS.map((logo) => ({ src: logo.src, alt: logo.name }))}
            speed={90}
            direction="left"
            logoHeight={72}
            gap={52}
            pauseOnHover
            scaleOnHover
            ariaLabel="Brands and collaborations"
          />
        </div>

        {/* SECTION 2 — ABOUT ME */}
        <section id="about" className="section section-beige">
          <div className="container about-grid">
            <div className="media-frame about-photo-frame">
              <img
                src={ABOUT_PHOTO}
                alt="Tanmay Thakkar portrait"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div className="about-copy">
              <span className="eyebrow eyebrow-pill">About Me</span>
              <h2 className="section-title">
                Behind the camera, in front of it, and everywhere in between.
              </h2>
              <p>
                My journey has allowed me to explore different sides of the industry,
                from working with brands and appearing in promotional campaigns to
                understanding how businesses communicate their value.
              </p>
              <p>
                I enjoy being on camera, creating ideas, and connecting people with
                opportunities. Today, I&apos;m bringing those experiences together to
                build something of my own.
              </p>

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
                    Growth &amp; Marketing Strategist, Managing Creative Collective at
                    JunoHub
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
        <section id="experience" className="section experience-section">
          <div className="container">
            <span className="eyebrow">Experience</span>
            <h2 className="section-title">Roles &amp; brand collaborations.</h2>

            <div className="experience-grid">
              <div className="experience-left-col">
                <img
                  src="/Photos/experience-bg.jpg"
                  alt="Tanmay Thakkar at JunoHub"
                  className="experience-full-img"
                />
                <div className="current-role-card" style={{ padding: '24px 28px' }}>
                  <span className="role-badge">Current Position</span>
                  <h3>JunoHub Creative Collective</h3>
                  <div className="current-role-sub">
                    Growth &amp; Marketing Strategist
                  </div>
                  <p>
                    Managing the Creative Collective vertical, connecting creative talent
                    with brands and driving growth initiatives.
                  </p>
                </div>
              </div>

              <div className="stamp-card" style={{ maxWidth: '100%' }}>
                <div className="stamp-top">
                  <div className="stamp-title">
                    ROLES &amp;
                    <br />
                    BRANDS
                  </div>
                  <div className="stamp-badge">
                    <span>SELECTED</span>
                    <span>PROJECTS</span>
                  </div>
                </div>

                <div className="projects-table">
                  {SELECTED_PROJECTS.map((project) => (
                    <div key={project.brand} className="project-row" style={{ padding: '12px 0' }}>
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
            <span className="eyebrow">Portfolio &amp; Brand Campaigns</span>
            <h2 className="section-title">Campaigns, shoots &amp; on-camera work that hit different.</h2>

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
                    {item.mediaType === 'video' ? (
                      <video
                        muted
                        loop
                        playsInline
                        autoPlay
                        preload="metadata"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      >
                        <source src={item.src.replace(/\.(mp4|MP4)$/, '.webm')} type="video/webm" />
                        <source src={item.src} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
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

        {/* BTS SECTION */}
        <section id="bts" className="section section-lavender-tint reveal-section">
          <div className="container">
            <span className="eyebrow eyebrow-pill">Behind The Scenes</span>
            <h2 className="section-title">Unfiltered BTS from set &amp; studio.</h2>

            <div className="bts-grid">
              {BTS_VIDEOS.map((bts) => (
                <article key={bts.id} className="bts-card">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    className="bts-video"
                  >
                    <source src={bts.src.replace(/\.(mp4|MP4)$/, '.webm')} type="video/webm" />
                    <source src={bts.src} type="video/mp4" />
                  </video>
                  <div className="bts-card-body">
                    <h3 className="portfolio-card-title">{bts.title}</h3>
                    <p className="portfolio-card-desc">{bts.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7 — EDUCATION & QUALIFICATIONS */}
        <section id="education" className="section education-section reveal-section">
          <div className="container">
            <span className="eyebrow">Education &amp; Credentials</span>
            <h2 className="section-title">Where the marketing mindset started.</h2>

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
            <span className="eyebrow eyebrow-pill">Contact</span>
            <h2 className="section-title">Have a Story to Tell?</h2>
            <p className="section-subtitle">
              Let&apos;s create something worth remembering.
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
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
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
                        placeholder="Optional"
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
          <div className="footer-top-grid">
            <div>
              <div className="footer-eyebrow">© TANMAY THAKKAR {new Date().getFullYear()}</div>
              <p className="footer-copy">
                Available for brand campaigns, modelling &amp; creative strategy.
                <br />
                Vadodara, Gujarat, India.
              </p>
            </div>

            <div>
              <div className="footer-eyebrow">LET&apos;S COLLABORATE</div>
              <p className="footer-copy">Drop your email to start a conversation.</p>
              <form
                className="footer-email-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  window.location.href = `mailto:${CONTACT_INFO.email}`;
                }}
              >
                <input
                  type="email"
                  required
                  placeholder="Email"
                  aria-label="Your email"
                  className="footer-email-input"
                />
                <button type="submit" className="footer-email-btn" aria-label="Send email">
                  →
                </button>
              </form>
            </div>

            <div>
              <div className="footer-eyebrow">SAY HELLO</div>
              <div className="footer-links-col">
                <a href="#contact" className="footer-link">
                  Contact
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
          </div>
        </div>
        <div className="footer-wordmark" aria-hidden="true">
          TANMAY.THAKKAR
        </div>
      </footer>

      {/* Landing Welcome Popup */}
      {showWelcomePopup && (
        <div
          className="welcome-modal-backdrop"
          onClick={() => setShowWelcomePopup(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to Tanmay Thakkar's portfolio"
        >
          <div className="welcome-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="welcome-modal-close"
              aria-label="Close popup"
              onClick={() => setShowWelcomePopup(false)}
            >
              <X size={18} />
            </button>
            <span className="eyebrow eyebrow-pill" style={{ marginBottom: 6 }}>
              Tanmay Thakkar
            </span>
            <h2 className="welcome-modal-title">Have a Story to Tell?</h2>
            <p className="welcome-modal-text">
              Looking for a brand face, UGC creator, or personal branding strategist?
              Let&apos;s build something memorable together.
            </p>
            <div className="welcome-modal-actions">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                onClick={() => setShowWelcomePopup(false)}
              >
                <MessageCircle size={17} />
                Book a Quick Chat
              </a>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowWelcomePopup(false)}
              >
                Explore Portfolio
              </button>
            </div>
          </div>
        </div>
      )}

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
            <div className="lightbox-media" style={{ backgroundColor: '#17243A' }}>
              {lightboxItem.mediaType === 'video' ? (
                <video
                  controls
                  autoPlay
                  playsInline
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                >
                  <source src={lightboxItem.src.replace(/\.(mp4|MP4)$/, '.webm')} type="video/webm" />
                  <source src={lightboxItem.src} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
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
