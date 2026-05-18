import React from 'react';

interface Props { onNavigate: (page: string) => void; }

export default function Privacy({ onNavigate }: Props) {
  return (
    <div style={{ backgroundColor: '#0a1628', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif' }}>

      {/* HERO */}
      <section style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1a2f55 100%)', padding: '100px 20px 80px', textAlign: 'center', borderBottom: '3px solid #FF7900' }}>
        <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '5px', marginBottom: '20px', textTransform: 'uppercase' }}>Legal</p>
        <h1 style={{ fontSize: '52px', fontWeight: '900', marginBottom: '24px' }}>Privacy <span style={{ color: '#FF7900' }}>Policy</span></h1>
        <p style={{ color: '#94a3b8', fontSize: '16px' }}>Last updated: January 2025</p>
      </section>

      {/* CONTENT */}
      <section style={{ maxWidth: '860px', margin: '0 auto', padding: '80px 20px' }}>
        {[
          {
            title: '1. Information We Collect',
            text: 'Transways Logistics collects information you provide directly, including your name, email address, phone number, company name, and logistics requirements when you fill out our consultation form or contact us. We also collect technical data such as IP address, browser type, and pages visited through cookies and analytics tools.'
          },
          {
            title: '2. How We Use Your Information',
            text: 'We use collected information to respond to your inquiries, provide logistics and freight forwarding services, send relevant service updates, improve our website experience, and comply with legal and regulatory obligations under Pakistani and international maritime law.'
          },
          {
            title: '3. Data Sharing & Disclosure',
            text: 'Transways does not sell, trade, or rent your personal information to third parties. We may share data with trusted service partners strictly for operational purposes (e.g., port authorities, customs agencies) and only as required to fulfill your logistics requirements or comply with regulatory obligations.'
          },
          {
            title: '4. Data Security',
            text: 'We implement industry-standard security measures to protect your personal data against unauthorized access, alteration, or disclosure. All sensitive communications are encrypted and stored securely. However, no method of transmission over the internet is 100% secure.'
          },
          {
            title: '5. Cookies',
            text: 'Our website uses cookies to enhance your browsing experience, analyze traffic, and personalize content. You may disable cookies through your browser settings, though this may affect some website functionality. Please refer to our Cookie Policy for full details.'
          },
          {
            title: '6. Your Rights',
            text: 'You have the right to access, correct, or delete your personal data held by Transways. To exercise these rights, please contact us at info@transways-scm.com. We will respond to all requests within 30 business days.'
          },
          {
            title: '7. Contact Us',
            text: 'If you have any questions regarding this Privacy Policy, please contact us at: info@transways-scm.com | +92 322 2783459 | Suite# 426-428, 4th Floor, Kejkashan Mall, Main Tariq Road, Karachi, Pakistan.'
          },
        ].map(section => (
          <div key={section.title} style={{ marginBottom: '48px', borderBottom: '1px solid #1e3a5f', paddingBottom: '40px' }}>
            <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#FF7900', marginBottom: '16px' }}>{section.title}</h2>
            <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: '1.9' }}>{section.text}</p>
          </div>
        ))}

        <button onClick={() => onNavigate('contact')} style={{ backgroundColor: '#FF7900', color: 'white', border: 'none', padding: '16px 40px', borderRadius: '6px', fontWeight: '900', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase', cursor: 'pointer' }}>
          Contact Us →
        </button>
      </section>
    </div>
  );
}