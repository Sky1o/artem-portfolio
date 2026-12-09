import { Link } from 'react-router-dom';
import Header from '../components/Header';
import '../styles/apie.css';
import instaIcon from '../insta.svg';
import fbIcon from '../fb.svg';
import tgIcon from '../tg.svg';
import { skillTags, socialLinks, statItems } from '../data/siteContent';

function ApiePage() {
  return (
    <div className="apie-page">
      <Header />

      <main className="apie-main">
        <section className="apie-hero">
          <div className="apie-left">
            <h1>Apie mane</h1>

            <p>
              Esu Artem Lobkov, multimedijos ir kompiuterinio dizaino studentas. Specializuojuosi 3D modeliavime. Studijų projektams su „Blender“ kūriau objektus, kuriuos panaudojau žaidimuose.
            </p>
            <p>
              Projektuoju žaidimų lygius, kuriu temines scenas ir tekstūruoju objektus. Dauguma mano darbų yra „low-poly“ stiliaus. Šiuo metu ieškau praktikos, kurioje galėčiau prisidėti prie 3D aplinkų ar žaidimų kūrimo.
            </p>

            <div className="apie-tags">
              {skillTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="apie-actions">
              <Link to="/darbai" className="primary-btn text-decoration-none">
                Peržiūrėti darbus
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
            {statItems.map((item) => (
              <div key={item.label} className="stat-item">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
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
