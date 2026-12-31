import { useEffect, useState } from 'react';
import './App.css';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=88',
    eyebrow: 'Wedding Stories',
    title: 'Your love,',
    accent: 'beautifully framed.',
  },
  {
    image: 'https://images.unsplash.com/photo-1529636798458-92182e662a36?auto=format&fit=crop&w=1800&q=88',
    eyebrow: 'Editorial Portraits',
    title: 'Every face has',
    accent: 'a story to tell.',
  },
  {
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1800&q=88',
    eyebrow: 'Timeless Celebrations',
    title: 'Moments that',
    accent: 'live forever.',
  },
];

const services = [
  {
    number: '01',
    title: 'Wedding Photography',
    text: 'Honest, luminous storytelling for the moments that feel most like you.',
    image: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=900&q=82',
  },
  {
    number: '02',
    title: 'Portrait Sessions',
    text: 'Relaxed portrait experiences with an editorial eye and a natural heart.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=82',
  },
  {
    number: '03',
    title: 'Fashion & Editorial',
    text: 'Distinctive visual direction for brands, artists, and modern campaigns.',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=82',
  },
];

const portfolio = [
  {
    category: 'Wedding',
    title: 'Amal & Rayan',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=84',
  },
  {
    category: 'Portrait',
    title: 'Quiet Light',
    image: 'https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?auto=format&fit=crop&w=1000&q=84',
  },
  {
    category: 'Editorial',
    title: 'Noir Chapter',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=84',
  },
  {
    category: 'Wedding',
    title: 'A Summer Vow',
    image: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=1000&q=84',
  },
];

function ArrowIcon({ direction = 'right' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={direction === 'left' ? 'flip' : ''}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.14 }
    );
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const changeSlide = (direction) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Glamour Studio home">
          <span>GLAMOUR</span>
          <em>STUDIO</em>
        </a>

        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
          <a className="active" href="#home" onClick={closeMenu}>Home</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#portfolio" onClick={closeMenu}>Portfolio</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a className="header-social" href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
          <InstagramIcon />
        </a>
        <button
          className={menuOpen ? 'menu-toggle open' : 'menu-toggle'}
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          {slides.map((slide, index) => (
            <div
              className={`hero-slide ${index === activeSlide ? 'active' : ''}`}
              key={slide.eyebrow}
              style={{ backgroundImage: `url("${slide.image}")` }}
              aria-hidden={index !== activeSlide}
            />
          ))}
          <div className="hero-grain" />
          <div className="hero-content">
            <p className="hero-eyebrow">{slides[activeSlide].eyebrow}</p>
            <h1 key={activeSlide}>
              {slides[activeSlide].title}<br />
              <em>{slides[activeSlide].accent}</em>
            </h1>
            <a className="text-link light" href="#portfolio">
              Explore our work <ArrowIcon />
            </a>
          </div>

          <div className="hero-controls">
            <button type="button" onClick={() => changeSlide(-1)} aria-label="Previous slide">
              <ArrowIcon direction="left" />
            </button>
            <div className="slide-count">
              <strong>0{activeSlide + 1}</strong>
              <span />
              <b>0{slides.length}</b>
            </div>
            <button type="button" onClick={() => changeSlide(1)} aria-label="Next slide">
              <ArrowIcon />
            </button>
          </div>

          <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
            <span>Scroll</span>
            <i />
          </a>
        </section>

        <section className="about section-pad" id="about">
          <div className="section-index reveal">01 / Our story</div>
          <div className="about-grid">
            <div className="about-heading reveal">
              <p className="kicker">Behind the lens</p>
              <h2>Artful imagery for<br /><em>life's real moments.</em></h2>
            </div>
            <div className="about-copy reveal">
              <p>
                We are a creative photography studio devoted to honest emotion,
                refined detail, and stories that feel unmistakably yours.
              </p>
              <p>
                From intimate celebrations to bold visual campaigns, our approach
                blends thoughtful direction with the beauty of the unscripted.
              </p>
              <a className="text-link" href="#contact">
                Meet the studio <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="about-stat reveal">
            <strong>10+</strong>
            <span>Years of creating<br />timeless stories</span>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-heading reveal">
            <div>
              <p className="kicker">What we do</p>
              <h2>Our <em>services</em></h2>
            </div>
            <a className="text-link" href="#contact">
              View all services <ArrowIcon />
            </a>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card reveal" key={service.number}>
                <div className="service-image">
                  <img src={service.image} alt="" />
                  <span>{service.number}</span>
                </div>
                <div className="service-body">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <a href="#contact" aria-label={`Learn about ${service.title}`}>
                    <ArrowIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio section-pad" id="portfolio">
          <div className="section-heading reveal">
            <div>
              <p className="kicker">Selected stories</p>
              <h2>Featured <em>work</em></h2>
            </div>
            <a className="text-link" href="#portfolio">
              View portfolio <ArrowIcon />
            </a>
          </div>
          <div className="portfolio-grid">
            {portfolio.map((item, index) => (
              <a className={`portfolio-item reveal item-${index + 1}`} href="#contact" key={item.title}>
                <img src={item.image} alt={item.title} />
                <div className="portfolio-overlay">
                  <p>{item.category}</p>
                  <h3>{item.title}</h3>
                  <span><ArrowIcon /></span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="testimonial section-pad">
          <div className="quote-mark reveal">“</div>
          <blockquote className="reveal">
            Glamour Studio didn't just capture our wedding.
            <em>They captured exactly how it felt.</em>
          </blockquote>
          <p className="reveal"><strong>Sarah & Daniel</strong><span>Wedding · Lahore</span></p>
        </section>

        <section className="contact" id="contact">
          <div className="contact-image" />
          <div className="contact-content reveal">
            <p className="kicker">Let's create together</p>
            <h2>Have a story<br />worth <em>remembering?</em></h2>
            <a className="text-link light" href="mailto:hello@glamourstudio.com">
              Book your session <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#home">
          <span>GLAMOUR</span>
          <em>STUDIO</em>
        </a>
        <p>© 2026 Glamour Studio</p>
        <div className="footer-links">
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="mailto:hello@glamourstudio.com">Email</a>
        </div>
      </footer>
    </div>
  );
}
