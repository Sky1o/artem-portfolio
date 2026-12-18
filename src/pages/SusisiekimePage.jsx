import { useRef, useState } from 'react';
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

const formMessages = {
  lt: {
    sending: 'Siunčiama…',
    unconfirmed: 'Nepavyko patvirtinti, kad žinutė išsiųsta. Galite susisiekti el. paštu.'
  },
  en: {
    sending: 'Sending…',
    unconfirmed: 'Delivery could not be confirmed. You can contact me by email.'
  }
};

function SusisiekimePage() {
  const { language, text: { contact, contactPage } } = useLanguage();
  const [searchParams] = useSearchParams();
  const confirmationPath = useHref('/susisiekime?sent=1');
  const confirmationUrl = new URL(confirmationPath, window.location.href).href;
  const [delivery, setDelivery] = useState('idle');
  const requestInProgress = useRef(false);
  const isSending = delivery === 'sending';
  const messages = formMessages[language];
  const showConfirmation = delivery === 'sent' || (delivery === 'idle' && searchParams.get('sent') === '1');

  async function sendMessage(event) {
    event.preventDefault();
    if (requestInProgress.current) return;

    const form = event.currentTarget;
    const fields = new URLSearchParams(new FormData(form));
    fields.delete('_next');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000);

    requestInProgress.current = true;
    setDelivery('sending');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fields,
        signal: controller.signal
      });
      const { success } = await response.json();
      if (!response.ok || String(success) !== 'true') {
        setDelivery('unconfirmed');
        return;
      }

      form.reset();
      setDelivery('sent');
    } catch {
      setDelivery('unconfirmed');
    } finally {
      clearTimeout(timeout);
      requestInProgress.current = false;
    }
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
            {delivery === 'unconfirmed' && (
              <p className="contact-confirmation text-warning" role="alert">{messages.unconfirmed}</p>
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

              <button type="submit" className="submit-btn" disabled={isSending}>
                {isSending && <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />}
                <span role="status">{isSending ? messages.sending : contactPage.send}</span>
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
