import { Link } from 'react-router-dom';
import logo from '../logo.png';
import { navItems } from '../data/siteContent';

function Header() {
  return (
    <header className="portfolio-header">
      <div className="header-shell d-flex align-items-center justify-content-between">
        <Link className="brand d-flex align-items-center text-decoration-none" to="/">
          <span className="brand-logo-frame">
            <img src={logo} alt="Artem portfolio logo" className="brand-logo" />
          </span>
          <span className="brand-text">
            <span className="brand-name">Artem Lobkov</span>
            <span className="brand-subtitle">PORTFOLIO</span>
          </span>
        </Link>

        <nav className="header-nav d-flex align-items-center" aria-label="Primary">
          {navItems.map((item) =>
            item.href.startsWith('/') ? (
              <Link key={item.label} to={item.href} className="nav-link-item">
                {item.label}
              </Link>
            ) : (
              <a key={item.label} href={item.href} className="nav-link-item">
                {item.label}
              </a>
            )
          )}

          <Link to="/susisiekime" className="contact-btn text-decoration-none">
            Susisiekime &gt;&gt;
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
