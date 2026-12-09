import { Link } from 'react-router-dom';
import logo from '../logo.png';
import { navItems } from '../data/siteContent';
import { useLanguage } from '../LanguageContext';

function Header() {
  const { language, setLanguage, text } = useLanguage();
  const nextLanguage = language === 'lt' ? 'en' : 'lt';
  const switchLabel = nextLanguage === 'en' ? 'Switch to English' : 'Perjungti į lietuvių kalbą';

  return (
    <header className="portfolio-header">
      <div className="header-shell d-flex align-items-center justify-content-between">
        <Link className="brand d-flex align-items-center text-decoration-none" to="/">
          <span className="brand-logo-frame">
            <img src={logo} alt="" className="brand-logo" />
          </span>
          <span className="brand-text">
            <span className="brand-name">Artem Lobkov</span>
            <span className="brand-subtitle">PORTFOLIO</span>
          </span>
        </Link>

        <nav className="header-nav d-flex align-items-center" aria-label={text.navigation}>
          {navItems.map(({ id, href }) => (
            <Link key={id} to={href} className="nav-link-item">{text[id]}</Link>
          ))}

          <Link to="/susisiekime" className="contact-btn text-decoration-none">
            {text.contact} <span aria-hidden="true">&gt;&gt;</span>
          </Link>
          <button
            type="button"
            className="language-btn"
            lang={nextLanguage}
            aria-label={switchLabel}
            title={switchLabel}
            onClick={() => setLanguage(nextLanguage)}
          >
            {nextLanguage.toUpperCase()}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
