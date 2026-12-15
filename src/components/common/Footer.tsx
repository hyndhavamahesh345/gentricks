import { COLLAB_EMAIL, SUPPORT_EMAIL, WHATSAPP_COMMUNITY_URL } from '../../data/ecosystem';
import { GentricksLogo } from './GentricksLogo';

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/gentricks__/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@GenTricks-01' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/gentricks/' },
  { label: 'X', href: 'https://x.com/GenTricks__' },
  { label: 'Reddit', href: 'https://www.reddit.com/r/GenTricks/' },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="wrap footer-top">
        <div className="footer-brand">
          <a href="#top" aria-label="Gentricks home">
            <GentricksLogo className="footer-logo" />
          </a>
          <p>A student tech community across India. Hackathons, workshops and a place to build with others.</p>
        </div>

        <nav className="footer-col" aria-label="Site">
          <h2>Site</h2>
          <a href="#our-story">About</a>
          <a href="#ecosystem">Tracks</a>
          <a href="#events">Events</a>
          <a href="#opportunities">Internships</a>
          <a href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noreferrer">WhatsApp community</a>
        </nav>

        <div className="footer-col">
          <h2>Contact</h2>
          <a href={`mailto:${COLLAB_EMAIL}`}>{COLLAB_EMAIL}<small>Events, partnerships, sponsorship</small></a>
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}<small>Help and data requests</small></a>
        </div>

        <nav className="footer-col" aria-label="Social">
          <h2>Follow</h2>
          {socialLinks.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label}</a>
          ))}
        </nav>
      </div>

      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Gentricks</span>
        <nav aria-label="Legal">
          <a href="#privacy-policy">Privacy policy</a>
          <a href="#terms">Terms</a>
          <a href="#privacy-requests">Manage your data</a>
        </nav>
      </div>
    </footer>
  );
}
