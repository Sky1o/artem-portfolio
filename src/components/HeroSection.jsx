import { Link } from 'react-router-dom';
import WorkStrip from './WorkStrip';
import fbIcon from '../fb.svg';
import instaIcon from '../insta.svg';
import tgIcon from '../tg.svg';
import { skillTags, socialLinks, statItems } from '../data/siteContent';
import { useLanguage } from '../LanguageContext';

function HeroSection() {
  const { text } = useLanguage();

  return (
    <section id="top" className="hero-section">
      <div className="hero-shell row g-0">
        <div className="col-12 col-lg-8 left-panel">
          <div className="content-inner">
            <span className="open-badge">
              <svg viewBox="0 0 10 10" className="status-dot" aria-hidden="true">
                <circle cx="5" cy="5" r="3.6" fill="#2AE76E">
                  <animate attributeName="r" values="3.2;4;3.2" dur="1.3s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.4;1;0.4" dur="1.3s" repeatCount="indefinite" />
                </circle>
              </svg>
              {text.home.availability}
            </span>

            <h1>
              <span className="title-main">3D </span>
              <span className="title-muted">{text.home.role}</span>
              <br />
              <span className="title-main">&amp; {text.home.designer}</span>
            </h1>

            <p>{text.home.introduction}</p>

            <div className="tags-wrap">
              {skillTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <p className="about-description" id="works">{text.home.bio}</p>

            <div className="actions-row">
              <Link to="/darbai" className="primary-btn text-decoration-none">
                {text.viewWorks}
              </Link>
            </div>

            <div className="bottom-row">
              <div className="about-actions">
                <div className="button-with-icons">
                  <Link to="/apie" className="secondary-btn text-decoration-none">
                    {text.moreAbout}
                  </Link>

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

                <div className="stats-wrap">
                  {statItems.map(({ id, value }) => (
                    <div key={id} className="stat-item">
                      <strong>{value}</strong>
                      <span>{text.stats[id]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4 right-panel">
          <WorkStrip />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
