import { Link } from 'react-router-dom';
import Header from '../components/Header';
import '../styles/apie.css';
import instaIcon from '../insta.svg';
import fbIcon from '../fb.svg';
import tgIcon from '../tg.svg';
import { skillTags, socialLinks, statItems } from '../data/siteContent';
import { useLanguage } from '../LanguageContext';

function ApiePage() {
  const { text } = useLanguage();

  return (
    <div className="apie-page">
      <Header />

      <main className="apie-main">
        <section className="apie-hero">
          <div className="apie-left">
            <h1>{text.about}</h1>
            {text.aboutBio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

            <div className="apie-tags">
              {skillTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="apie-actions">
              <Link to="/darbai" className="primary-btn text-decoration-none">
                {text.viewWorks}
              </Link>

              <div className="social-group">
                <a className="social-btn" href={socialLinks.instagram} aria-label="Instagram">
                  <img src={instaIcon} alt="Instagram" />
                </a>
                <a className="social-btn" href={socialLinks.facebook} aria-label="Facebook">
                  <img src={fbIcon} alt="Facebook" />
                </a>
                <a className="social-btn" href={socialLinks.telegram} aria-label="Telegram">
                  <img src={tgIcon} alt="Telegram" />
                </a>
              </div>
            </div>
          </div>

          <aside className="apie-stats">
            {statItems.map(({ id, value }) => (
              <div key={id} className="stat-item">
                <strong>{value}</strong>
                <span>{text.stats[id]}</span>
              </div>
            ))}
          </aside>
        </section>
      </main>

      <footer className="portfolio-footer">© 2026 Artem Lobkov</footer>
    </div>
  );
}

export default ApiePage;
