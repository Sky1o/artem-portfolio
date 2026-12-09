import Header from '../components/Header';
import '../styles/susisiekime.css';
import instaIcon from '../insta.svg';
import fbIcon from '../fb.svg';
import tgIcon from '../tg.svg';
import { socialLinks } from '../data/siteContent';
import { useLanguage } from '../LanguageContext';

function SusisiekimePage() {
  const { text: { contact, contactPage } } = useLanguage();

  return (
    <div className="susisiekime-page">
      <Header />

      <main className="susisiekime-main">
        <section className="susisiekime-hero">
          <div className="susisiekime-left">
            <div className="section-label">{contactPage.label}</div>
            <h1 className="susisiekime-title">{contact}</h1>
            <p className="susisiekime-description">{contactPage.description}</p>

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
            <div className="form-title">{contactPage.form}</div>
            <form className="contact-form">
              <label>
                {contactPage.name}
                <input type="text" placeholder={contactPage.namePlaceholder} />
              </label>

              <div className="form-row">
                <label>
                  {contactPage.email}
                  <input type="email" placeholder={contactPage.emailPlaceholder} />
                </label>
                <label>
                  {contactPage.subject}
                  <input type="text" placeholder={contactPage.subjectPlaceholder} />
                </label>
              </div>

              <label className="textarea-label">
                {contactPage.message}
                <textarea placeholder={contactPage.messagePlaceholder} />
              </label>

              <button type="submit" className="submit-btn">
                {contactPage.send}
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
