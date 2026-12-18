import { useEffect, useState } from 'react';
import { useHref, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import '../styles/susisiekime.css';
import instaIcon from '../insta.svg';
import fbIcon from '../fb.svg';
import tgIcon from '../tg.svg';
import { contactEmail, socialHandles, socialLinks } from '../data/siteContent';
import { useLanguage } from '../LanguageContext';

const socialContacts = [
  { title: 'Telegram', href: socialLinks.telegram, handle: `@${socialHandles.telegram}`, icon: tgIcon },
  { title: 'Instagram', href: socialLinks.instagram, handle: `@${socialHandles.instagram}`, icon: instaIcon },
  { title: 'Facebook', href: socialLinks.facebook, handle: 'Artem Lobkov', icon: fbIcon }
];

const sendingLabels = { lt: 'Siunčiama…', en: 'Sending…' };

function SusisiekimePage() {
  const { language, text: { contact, contactPage } } = useLanguage();
  const [searchParams] = useSearchParams();
  const confirmationPath = useHref('/susisiekime?sent=1');
  const confirmationUrl = new URL(confirmationPath, window.location.href).href;
  const [isSending, setIsSending] = useState(false);
  const sendLabel = isSending ? sendingLabels[language] : contactPage.send;
  const showConfirmation = !isSending && searchParams.get('sent') === '1';

  useEffect(() => {
    function resetOnReturn(event) {
      if (event.persisted) setIsSending(false);
    }

    window.addEventListener('pageshow', resetOnReturn);
    return () => window.removeEventListener('pageshow', resetOnReturn);
  }, []);

  function sendMessage(event) {
    if (isSending) {
      event.preventDefault();
      return;
    }

    setIsSending(true);
  }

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
              {socialContacts.map(({ title, href, handle, icon }) => (
                <a key={title} className="contact-card" href={href} target="_blank" rel="noreferrer">
                  <span className="contact-icon">
                    <img src={icon} alt="" />
                  </span>
                  <div>
                    <div className="contact-title">{title}</div>
                    <div className="contact-handle">{handle}</div>
                  </div>
                </a>
              ))}

              <a className="contact-card" href={`mailto:${contactEmail}`}>
                <span className="contact-icon contact-icon-email" aria-hidden="true">@</span>
                <div>
                  <div className="contact-title">{contactPage.emailContact}</div>
                  <div className="contact-handle">{contactEmail}</div>
                </div>
              </a>
            </div>
          </div>

          <div className="susisiekime-right">
            <div className="form-title">{contactPage.form}</div>
            {showConfirmation && (
              <p className="contact-confirmation" role="status">{contactPage.sent}</p>
            )}
            <form className="contact-form" action={`https://formsubmit.co/${contactEmail}`} method="post" onSubmit={sendMessage}>
              <input type="hidden" name="_captcha" value="false" />
              <input type="text" name="_honey" autoComplete="off" hidden />
              <input type="hidden" name="_next" value={confirmationUrl} />
              <input type="hidden" name="_subject" value="Portfolio contact form" />
              <label>
                {contactPage.name}
                <input type="text" name="name" autoComplete="name" placeholder={contactPage.namePlaceholder} readOnly={isSending} />
              </label>

              <div className="form-row">
                <label>
                  {contactPage.email}
                  <input type="email" name="email" autoComplete="email" placeholder={contactPage.emailPlaceholder} readOnly={isSending} required />
                </label>
                <label>
                  {contactPage.subject}
                  <input type="text" name="subject" placeholder={contactPage.subjectPlaceholder} readOnly={isSending} />
                </label>
              </div>

              <label className="textarea-label">
                {contactPage.message}
                <textarea name="message" placeholder={contactPage.messagePlaceholder} readOnly={isSending} required />
              </label>

              <button type="submit" className="submit-btn" disabled={isSending} aria-label={sendLabel}>
                {isSending && <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />}
                <span role="status">{sendLabel}</span>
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
