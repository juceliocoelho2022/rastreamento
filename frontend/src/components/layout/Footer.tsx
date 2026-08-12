import './Footer.css';

const SOCIAL_LINKS = [
  { href: 'https://www.facebook.com', icon: '/img/icones/facebook.png', label: 'Facebook' },
  { href: 'https://www.instagram.com', icon: '/img/icones/instagram.png', label: 'Instagram' },
  { href: 'https://www.linkedin.com', icon: '/img/icones/linkedin.png', label: 'LinkedIn' },
  { href: 'https://wa.me', icon: '/img/icones/whatsapp.png', label: 'WhatsApp' },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-social">
        {SOCIAL_LINKS.map((link) => (
          <a key={link.label} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label}>
            <img src={link.icon} alt="" />
          </a>
        ))}
      </div>
      <p>&copy; {new Date().getFullYear()} Track Brasil Express — Todos os direitos reservados.</p>
    </footer>
  );
}
