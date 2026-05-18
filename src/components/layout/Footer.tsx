import React from 'react';

const LinkedinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.732-2.004 1.438-.103.249-.129.597-.129.946v5.421h-3.554s.047-8.789 0-9.714h3.554v1.375c.427-.659 1.191-1.599 2.897-1.599 2.117 0 3.704 1.385 3.704 4.362v5.576zM5.337 8.855c-1.144 0-1.915-.762-1.915-1.715 0-.955.771-1.715 1.921-1.715 1.147 0 1.918.759 1.942 1.715 0 .953-.795 1.715-1.948 1.715zm1.581 11.597H3.754V9.338h3.164v10.114zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const XIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.207-6.802-5.997 6.802H2.25l7.73-8.835L2.25 2.25h6.82l4.713 6.231 5.45-6.231zM17.002 20.331h1.834L6.822 4.189H4.853l12.149 16.142z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const Footer = ({ onNavigate }: { onNavigate?: (page: string) => void }) => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'LinkedIn', icon: <LinkedinIcon />, url: 'https://linkedin.com', color: '#0077B5' },
    { name: 'Facebook', icon: <FacebookIcon />, url: 'https://facebook.com', color: '#1877F2' },
    { name: 'X', icon: <XIcon />, url: 'https://x.com', color: '#000000' },
    { name: 'YouTube', icon: <YouTubeIcon />, url: 'https://youtube.com', color: '#FF0000' },
  ];

  const footerLinks = [
    {
      title: 'Company',
      links: [
        { text: 'About Us', page: 'about' },
        { text: 'Services', page: 'services' },
        { text: 'Contact', page: 'contact' },
      ],
    },
    {
      title: 'Services',
      links: [
        { text: 'Maritime Coordination', page: 'services' },
        { text: 'Customs Clearance', page: 'services' },
        { text: 'Industrial Logistics', page: 'services' },
        { text: 'Supply Chain Solutions', page: 'services' },
      ],
    },
  ];

  return (
    <footer style={{ backgroundColor: '#001A3A', color: 'white' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '80px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '60px', marginBottom: '80px' }}>

          {/* Brand column */}
          <div>
            <img src="/src/assets/transways_logo_white.svg" alt="Transways Logo" style={{ height: '60px', marginBottom: '24px', objectFit: 'contain' }} />
            <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.6', marginBottom: '32px' }}>
              Pakistan's premier freight forwarding and logistics partner, delivering excellence across maritime, customs, and industrial sectors since 1999.
            </p>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              {socialLinks.map((social) => (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" title={social.name}
                  style={{ width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.7)', transition: 'all 0.3s ease', cursor: 'pointer', textDecoration: 'none' }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.backgroundColor = social.color; el.style.borderColor = social.color; el.style.color = 'white'; el.style.transform = 'translateY(-4px)'; }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.backgroundColor = 'rgba(255,255,255,0.08)'; el.style.borderColor = 'rgba(255,255,255,0.15)'; el.style.color = 'rgba(255,255,255,0.7)'; el.style.transform = 'translateY(0)'; }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 style={{ fontSize: '14px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '24px', color: 'rgba(255,255,255,0.9)' }}>
                {section.title}
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {section.links.map((link) => (
                  <li key={link.text} style={{ marginBottom: '16px' }}>
                    <button
                      onClick={() => onNavigate && onNavigate(link.page)}
                      style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'left', transition: 'color 0.25s ease' }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = '#FF7900'; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.5)'; }}
                    >
                      {link.text}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginBottom: '40px' }} />

        {/* Bottom section */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>
            &copy; {currentYear} Transways Logistics. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '32px' }}>
            <button onClick={() => onNavigate && onNavigate('privacy')}
              style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.25s ease' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = '#FF7900'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.4)'; }}
            >
              Privacy
            </button>
            <button onClick={() => onNavigate && onNavigate('terms')}
              style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.25s ease' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = '#FF7900'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.4)'; }}
            >
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;