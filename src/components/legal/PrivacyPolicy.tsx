import { COLLAB_EMAIL, SUPPORT_EMAIL } from '../../data/ecosystem';

export function PrivacyPolicy() {
  return (
    <article className="legal-page section-space" aria-labelledby="privacy-heading">
      <div className="site-container">
        <header className="legal-header">
          <p className="eyebrow"><span aria-hidden="true" /> Your data</p>
          <h1 id="privacy-heading">Privacy policy</h1>
          <p className="legal-meta">
            <span>Last updated: December 2026</span>
          </p>
        </header>

        <div className="legal-summary-card">
          <p>
            <strong>This website has no signup form, and we don&apos;t ask for your details here.</strong>{' '}
            We only receive what you choose to send us by email or WhatsApp.
          </p>
        </div>

        <div className="legal-content">
          <section className="legal-section">
            <h2>When you contact us</h2>
            <p>
              If you email us, or message us on WhatsApp to ask a question or apply for an internship, we receive your
              email address or phone number and whatever you write. We use it to reply and to handle your request. We don&apos;t sell it.
            </p>
            <p>If you join our WhatsApp community, other members may be able to see your number and profile.</p>
          </section>

          <section className="legal-section">
            <h2>When you visit this website</h2>
            <p>
              Our hosting provider, Vercel, may process basic technical data such as your IP address and browser type to
              deliver the site and keep it secure. Fonts load from Google and some photos load from Pexels, so those
              services also receive your IP address.
            </p>
          </section>

          <section className="legal-section">
            <h2>Other websites</h2>
            <p>
              Hackathon registration happens on separate websites, which ask for their own details. Links to
              WhatsApp and social media also take you to services with their own privacy policies.
            </p>
          </section>

          <section className="legal-section">
            <h2>See, correct or delete your details</h2>
            <p>
              If you have shared details with us, including through the signup form this site used to have, email{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-link">{SUPPORT_EMAIL}</a>. You can ask us to show you
              what we hold, correct it or delete it, or withdraw your consent.
            </p>
          </section>

          <section className="legal-section">
            <h2>Complaints</h2>
            <p>
              Send privacy complaints to the same address. We acknowledge them within 48 business hours and aim to resolve
              them within 30 days. If you aren&apos;t satisfied with our response, you can approach the Data Protection Board of India.
            </p>
            <div className="officer-card">
              <p><strong>Privacy requests and complaints:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>
              <p><strong>Everything else:</strong> <a href={`mailto:${COLLAB_EMAIL}`}>{COLLAB_EMAIL}</a></p>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
