import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ArrowUp, Calendar, LogIn, Menu, Moon, Sun, X } from 'lucide-react';
import Logo from './Logo';
import { useTheme } from '../../theme';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [theme, toggleTheme] = useTheme();
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    return localStorage.getItem('iqrahub-lang') === 'so' ? 'so' : 'en';
  });
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 8);
      setShowScrollTop(scrollTop > 420);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLang = (nextLang) => {
    localStorage.setItem('iqrahub-lang', nextLang);
    setLang(nextLang);
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = nextLang;
  };

  const navLinks = [
    { name: lang === 'so' ? 'Bogga hore' : 'Home', path: '/', end: true },
    { name: lang === 'so' ? 'Astaamaha' : 'Features', path: '/features' },
    { name: lang === 'so' ? 'Xalalka' : 'Solutions', path: '/solutions' },
    { name: lang === 'so' ? 'Qiimaha' : 'Pricing', path: '/pricing' },
    { name: lang === 'so' ? 'Nagu saabsan' : 'About', path: '/about' },
    { name: lang === 'so' ? 'Xiriir' : 'Contact', path: '/contact' },
  ];

  const closeMenu = () => setIsOpen(false);
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <header className={`iqra-site-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="iqra-nav-inner">
        <Link to="/" className="iqra-brand-lockup iqra-nav-brand" aria-label="IqraHub Home">
          <Logo size="nav" theme={theme} linkTo={null} className="iqra-nav-logo" />
        </Link>

        <nav className="iqra-desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              className={({ isActive }) => `iqra-nav-link${isActive ? ' is-active' : ''}`}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="iqra-nav-actions">
          <button
            type="button"
            className="iqra-nav-icon-button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <div className="iqra-nav-language-switch" aria-label="Choose language">
            <button type="button" className={`iqra-nav-language${lang === 'en' ? ' is-active' : ''}`} onClick={() => changeLang('en')} aria-label="English" title="English" aria-pressed={lang === 'en'}>EN</button>
            <button type="button" className={`iqra-nav-language${lang === 'so' ? ' is-active' : ''}`} onClick={() => changeLang('so')} aria-label="Somali" title="Somali" aria-pressed={lang === 'so'}>SO</button>
          </div>
          <a href="/system/index.html#login" className="iqra-nav-login">
            <LogIn size={15} />
            <span>{lang === 'so' ? 'Soo gal' : 'Login'}</span>
          </a>
          <Link to="/request-demo" className="iqra-btn iqra-btn-primary iqra-btn-sm iqra-nav-desktop-cta">
            <span>{lang === 'so' ? 'Codso bandhig' : 'Request a demo'}</span>
            <Calendar size={14} />
          </Link>
          <button
            type="button"
            className="iqra-nav-menu-toggle"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="iqra-mobile-navigation"
          >
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="iqra-mobile-nav" id="iqra-mobile-navigation">
          <nav aria-label="Mobile navigation">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.end}
                onClick={closeMenu}
                className={({ isActive }) => `iqra-mobile-nav-link${isActive ? ' is-active' : ''}`}
              >
                <span className="iqra-mobile-nav-index">0{index + 1}</span>
                <span>{link.name}</span>
              </NavLink>
            ))}
          </nav>
          <div className="iqra-mobile-nav-actions">
            <a href="/system/index.html#login" onClick={closeMenu} className="iqra-btn iqra-btn-secondary">
              <LogIn size={16} />
              <span>{lang === 'so' ? 'Soo gal' : 'Login'}</span>
            </a>
            <Link to="/request-demo" onClick={closeMenu} className="iqra-btn iqra-btn-primary">
              <Calendar size={16} />
              <span>{lang === 'so' ? 'Codso bandhig' : 'Request a demo'}</span>
            </Link>
          </div>
        </div>
      )}

      {showScrollTop && (
        <button
          type="button"
          className="iqra-scroll-top"
          onClick={scrollToTop}
          aria-label={lang === 'so' ? 'Kor ugu laabo' : 'Back to top'}
          title={lang === 'so' ? 'Kor ugu laabo' : 'Back to top'}
        >
          <ArrowUp size={19} aria-hidden="true" />
        </button>
      )}
    </header>
  );
}
