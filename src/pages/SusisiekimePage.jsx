import Header from '../components/Header';
import '../styles/susisiekime.css';
import instaIcon from '../insta.svg';
import fbIcon from '../fb.svg';
import tgIcon from '../tg.svg';
import { socialLinks } from '../data/siteContent';

function SusisiekimePage() {
  return (
    <div className="susisiekime-page">
      <Header />

      <main className="susisiekime-main">
        <section className="susisiekime-hero">
          <div className="susisiekime-left">
            <div className="section-label">Kontaktai</div>
            <h1 className="susisiekime-title">Susisiekime</h1>
            <p className="susisiekime-description">
              Turite projektą ar idėją? Rašykite — aptarsime viską ir sukursime kažką įdomaus kartu.
            </p>

            <div className="contact-list">
              <a className="contact-card" href={socialLinks.telegram} target="_blank" rel="noreferrer">
                <span className="contact-icon">
                  <img src={tgIcon} alt="Telegram" />
                </span>
                <div>
                  <div className="contact-title">Telegram</div>
                  <div className="contact-handle">@artem_lobkov</div>
                </div>
              </a>

              <a className="contact-card" href={socialLinks.instagram} target="_blank" rel="noreferrer">
                <span className="contact-icon">
                  <img src={instaIcon} alt="Instagram" />
                </span>
                <div>
                  <div className="contact-title">Instagram</div>
                  <div className="contact-handle">@artem_lobkov</div>
                </div>
              </a>

              <a className="contact-card" href={socialLinks.facebook} target="_blank" rel="noreferrer">
                <span className="contact-icon">
                  <img src={fbIcon} alt="Facebook" />
                </span>
                <div>
                  <div className="contact-title">Facebook</div>
                  <div className="contact-handle">Artem Lobkov</div>
                </div>
              </a>
            </div>
          </div>

          <div className="susisiekime-right">
            <div className="form-title">Arba parašykite čia</div>
            <form className="contact-form">
              <label>
                VARDAS
                <input type="text" placeholder="Jūsų vardas" />
              </label>

              <div className="form-row">
                <label>
                  EL. PAŠTAS
                  <input type="email" placeholder="email@pvz.lt" />
                </label>
                <label>
                  TEMA
                  <input type="text" placeholder="3D Modelis..." />
                </label>
              </div>

              <label className="textarea-label">
                ŽINUTĖ
                <textarea placeholder="Papasakokite apie projektą..."></textarea>
              </label>

              <button type="submit" className="submit-btn">
                Siųsti laišką
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">© 2026 Artem Lobkov</footer>
    </div>
  );
}

export default SusisiekimePage;
