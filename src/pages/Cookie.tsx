import React from 'react';

export default function Cookie({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div style={{ backgroundColor: '#0a1628', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif' }}>

      {/* Hero Banner */}
      <section style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1a2f55 100%)', padding: '100px 20px 80px', textAlign: 'center', borderBottom: '3px solid #FF7900' }}>
        <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '5px', marginBottom: '20px', textTransform: 'uppercase' }}>Policy</p>
        <h1 style={{ fontSize: '52px', fontWeight: '900', lineHeight: '1.2', marginBottom: '24px' }}>
          Cookie <span style={{ color: '#FF7900' }}>Policy</span>
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '16px', maxWidth: '600px', margin: '0 auto', lineHeight: '1.8' }}>
          Last updated: January 2025
        </p>
      </section>

      {/* Content */}
      <section style={{ maxWidth: '900px', margin: '0 auto', padding: '80px 40px' }}>
        {[
          { title: 'What Are Cookies', content: 'Cookies are small text files stored on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our site.' },
          { title: 'How We Use Cookies', content: 'Transways uses cookies to analyze website traffic, remember your preferences, improve site performance, and provide relevant content. We do not use cookies to collect personally identifiable information without your consent.' },
          { title: 'Types of Cookies We Use', content: 'We use essential cookies required for the website to function, analytics cookies to understand visitor behavior, and preference cookies to remember your settings. We do not use advertising or tracking cookies.' },
          { title: 'Third-Party Cookies', content: 'We may use third-party services such as Google Analytics that set their own cookies. These are governed by the respective privacy policies of those third parties. We have no control over these cookies.' },
          { title: 'Managing Cookies', content: 'You can control and manage cookies through your browser settings. Please note that disabling certain cookies may affect the functionality of our website. Most browsers allow you to refuse cookies or delete existing ones.' },
          { title: 'Contact Us', content: 'If you have any questions about our Cookie Policy, please contact us at info@transways.com or call us at 0092-322-2783459.' },
        ].map((section, i) => (
          <div key={i} style={{ marginBottom: '40px', paddingBottom: '40px', borderBottom: i < 5 ? '1px solid #1e3a5f' : 'none' }}>
            <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#FF7900', marginBottom: '16px' }}>{section.title}</h2>
            <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: '1.9' }}>{section.content}</p>
          </div>
        ))}

        <button
          onClick={() => onNavigate('home')}
          style={{ backgroundColor: '#FF7900', color: 'white', border: 'none', padding: '16px 40px', fontSize: '13px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.15em', borderRadius: '4px', cursor: 'pointer', marginTop: '20px' }}>
          Back to Home
        </button>
      </section>

    </div>
  );
}