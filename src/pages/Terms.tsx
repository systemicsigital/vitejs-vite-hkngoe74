import React from 'react';

interface Props { onNavigate: (page: string) => void; }

export default function Terms({ onNavigate }: Props) {
  return (
    <div style={{ backgroundColor: '#0a1628', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif' }}>

      {/* HERO */}
      <section style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1a2f55 100%)', padding: '100px 20px 80px', textAlign: 'center', borderBottom: '3px solid #FF7900' }}>
        <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '5px', marginBottom: '20px', textTransform: 'uppercase' }}>Legal</p>
        <h1 style={{ fontSize: '52px', fontWeight: '900', marginBottom: '24px' }}>Terms of <span style={{ color: '#FF7900' }}>Service</span></h1>
        <p style={{ color: '#94a3b8', fontSize: '16px' }}>Last updated: January 2025</p>
      </section>

      {/* CONTENT */}
      <section style={{ maxWidth: '860px', margin: '0 auto', padding: '80px 20px' }}>
        {[
          {
            title: '1. Acceptance of Terms',
            text: 'By accessing or using Transways Logistics services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services. Transways reserves the right to update these terms at any time without prior notice.'
          },
          {
            title: '2. Services Provided',
            text: 'Transways Logistics provides freight forwarding, maritime coordination, customs clearance, industrial logistics, and supply chain management services. All services are subject to availability and applicable Pakistani and international regulations, including port authority and customs requirements.'
          },
          {
            title: '3. Client Responsibilities',
            text: 'Clients are responsible for providing accurate cargo information, complete documentation, and timely instructions. Any delays, fines, or additional costs arising from incorrect or incomplete information provided by the client will be the sole responsibility of the client.'
          },
          {
            title: '4. Liability Limitations',
            text: 'Transways acts as an agent for clients in arranging freight services. Our liability is limited to direct damages only and shall not exceed the value of the freight charges paid for the specific shipment. We are not liable for delays caused by weather, port congestion, customs delays, or force majeure events.'
          },
          {
            title: '5. Payment Terms',
            text: 'All invoices are due within the agreed payment terms. Late payments may attract additional charges. Transways reserves the right to withhold cargo documentation or delay services for accounts with outstanding balances.'
          },
          {
            title: '6. Confidentiality',
            text: 'Transways maintains strict confidentiality of all client cargo, business, and financial information. We do not disclose client information to third parties except as required by law, port authorities, or customs regulations.'
          },
          {
            title: '7. Governing Law',
            text: 'These Terms of Service are governed by the laws of Pakistan. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts of Karachi, Pakistan.'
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