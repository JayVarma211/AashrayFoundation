import { Link } from 'react-router-dom';
import QrCode from '../Common/QrCode';
import { useSiteContent } from '../../lib/useContent';
import './Footer.css';

const defaultFooterSections = [
  {
    title: 'About Us',
    links: [
      { label: 'Management Team', path: '/about/management-team' },
      { label: 'Legal Documents', path: '/about/legal-documents' },
      { label: 'Gallery', path: '/gallery' },
    ],
  },
  {
    title: 'Our Projects',
    links: [
      { label: 'Vidhyalaya', path: '/programs/education' },
      { label: 'Nari Tarang', path: '/programs/women-empowerment' },
      { label: 'Zero Hunger Drive', path: '/programs/zero-hunger-drive' },
      { label: 'Project JAL', path: '/programs/jal-project' },
      { label: 'Ashray Ka Aashra', path: '/programs/orphanage' },
      { label: 'Sahara', path: '/programs/medical' },
      { label: 'Ashray Ka Aashram', path: '/programs/old-age-home' },
      { label: 'Pashu Premi', path: '/programs/pashu-premi' },
    ],
  },
  {
    title: 'Get Involved',
    links: [
      { label: 'Volunteer', path: '/volunteer' },
      { label: 'Donate', path: '/donate' },
    ],
  },
  {
    title: 'Contact Us',
    links: [
      { label: 'Get in Touch', path: '/ContactUs' },
    ],
  },
];

const defaultSocials = {
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
};

function Footer() {
  const { settings } = useSiteContent();
  const org = settings.org || {};
  const footer = settings.footer || {};
  const socials = settings.socials || {};
  const donation = settings.donation || {};

  const footerSections =
    Array.isArray(footer.columns) && footer.columns.length
      ? footer.columns
      : defaultFooterSections;

  const socialLinks = [
    { key: 'facebook', label: 'Facebook', url: socials.facebook, icon: defaultSocials.facebook },
    { key: 'instagram', label: 'Instagram', url: socials.instagram, icon: defaultSocials.instagram },
    { key: 'youtube', label: 'YouTube', url: socials.youtube, icon: defaultSocials.youtube },
  ].filter((platform) => platform.url);

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo" aria-label={`${org.name || 'Ashray for Life Foundation'} home`}>
            <img src={org.logo || 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246342/ashray/Ashray-Foundation-logo.png'} alt={org.name || 'Ashray for Life Foundation'} />
          </Link>
          <p className="footer-brand-text">
            {footer.about || 'A non-profit organisation working across seven sectors of social development.'}
          </p>
          <div className="footer-brand-social">
            {socialLinks.map((platform) => (
              <a
                key={platform.key}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={platform.label}
              >
                {platform.icon}
              </a>
            ))}
          </div>
        </div>

        {footerSections.map((section) => (
          <div key={section.title} className="footer-col">
            <h2>{section.title}</h2>
            <ul>
              {section.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer-col footer-qr-col">
          <h2>Donate</h2>
          <QrCode
            src={donation.qrImage || 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246550/ashray/qr-code.jpg'}
            alt="QR code to donate via UPI"
            className="footer-qr"
          />
          <p className="footer-qr-label">Scan to donate via UPI</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>{footer.regNumber || 'Reg. No. E-37237, Mumbai, Maharashtra'}</p>
        <p>{footer.copyright || '© 2022 Ashray for Life Foundation'}</p>
        <div className="footer-links">
          <Link to="#">Privacy Policy</Link>
          <Link to="#">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
