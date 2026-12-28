import { Link } from 'react-router-dom';

const footerLinks = [
  { label: 'Perspective', to: '/about' },
  { label: 'Capabilities', to: '/products' },
  { label: 'Journal', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bz-footer">
      <div className="bz-footer-topline">
        <span>THE NEXT MOVE STARTS HERE</span>
        <span className="bz-footer-topline-right">BRENZIL / INDIA</span>
      </div>

      <div className="bz-footer-main">
        <div className="bz-footer-brand-column">
          <Link to="/" className="bz-footer-brand" aria-label="BRENZIL home">
            <img src="/brenzil-logo.png" alt="BRENZIL" />
          </Link>
          <p>A different point of view.<br />A more considered way forward.</p>
        </div>

        <div className="bz-footer-statement">
          <span className="bz-eyebrow bz-eyebrow-light">KEEP THE CURRENT MOVING</span>
          <p>Make room<br />for <em>what's next.</em></p>
          <Link to="/contact" className="bz-footer-cta">
            Talk to our team
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="bz-footer-links-column">
          <span className="bz-footer-heading">Explore</span>
          {footerLinks.map((item) => (
            <Link key={item.to} to={item.to}>{item.label}</Link>
          ))}
        </div>

        <div className="bz-footer-links-column bz-footer-contact-column">
          <span className="bz-footer-heading">Get in touch</span>
          <a href="mailto:gk2switchgear@gmail.com">gk2switchgear@gmail.com</a>
          <a href="tel:+918460645021">+91 84606 45021</a>
          <span className="bz-footer-note">For enquiries, partnerships<br />and everything in between.</span>
        </div>
      </div>

      <div className="bz-footer-bottom">
        <span>© 2026 BRENZIL. ALL RIGHTS RESERVED.</span>
        <span>DESIGNED TO THINK DIFFERENTLY.</span>
        <Link to="/" aria-label="Back to top">BACK TO TOP ↑</Link>
      </div>
    </footer>
  );
}
