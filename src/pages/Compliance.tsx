import React from 'react';

export default function Compliance({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div style={{ backgroundColor: '#0a1628', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif' }}>

      {/* Hero Banner */}
      <section style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1a2f55 100%)', padding: '100px 20px 80px', textAlign: 'center', borderBottom: '3px solid #FF7900' }}>
        <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '5px', marginBottom: '20px', textTransform: 'uppercase' }}>Policy</p>
        <h1 style={{ fontSize: '52px', fontWeight: '900', lineHeight: '1.2', marginBottom: '24px' }}>
          Compliance <span style={{ color: '#FF7900' }}>Framework</span>
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '16px', maxWidth: '600px', margin: '0 auto', lineHeight: '1.8' }}>
          Last updated: January 2025
        </p>
      </section>

      {/* Content */}
      <section style={{ maxWidth: '900px', margin: '0 auto', padding: '80px 40px' }}>
        {[
          { title: 'Regulatory Compliance', content: 'Transways is fully compliant with all applicable Pakistani and international trade regulations. We hold valid licenses from all major customs authorities and operate under the oversight of SECP, PIFFA, and KCCI.' },
          { title: 'International Memberships', content: 'We are proud members of FIATA, United Nations Global Impact, United Nations Procurement Division, US Customs and Border Protection Agency, Pakistan International Freight Forwarders Association, Karachi Chamber of Commerce and Industry, and the Global Logistics Network.' },
          { title: 'Customs Compliance', content: 'Our customs clearance operations strictly follow Pakistani customs laws, SRO regulations, and international trade agreements. We maintain 100% documentation accuracy and zero tolerance for non-compliant shipments.' },
          { title: 'Data Protection', content: 'Transways takes customer data protection seriously. We comply with applicable data protection laws and maintain strict confidentiality of all client information, shipment details, and business intelligence.' },
          { title: 'Anti-Corruption Policy', content: 'We maintain a zero-tolerance policy toward bribery, corruption, and unethical business practices. All our staff are trained in ethical conduct and compliance with local and international anti-corruption laws.' },
          { title: 'Environmental Compliance', content: 'Transways is committed to environmentally responsible logistics operations. We comply with all environmental regulations applicable to our operations and continuously work to reduce our carbon footprint.' },
          { title: 'Contact Compliance Team', content: 'For compliance-related inquiries, please contact us at info@transways.com or call 0092-322-2783459. Our compliance team is available Monday to Friday, 9am to 6pm PST.' },
        ].map((section, i) => (
          <div key={i} style={{ marginBottom: '40px', paddingBottom: '40px', borderBottom: i < 6 ? '1px solid #1e3a5f' : 'none' }}>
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