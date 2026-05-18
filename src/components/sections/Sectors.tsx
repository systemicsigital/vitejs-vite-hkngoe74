import React from 'react';
import { Factory, Construction, Container, Anchor } from 'lucide-react';

const Sectors = () => {
  const sectors = [
    { name: "Textile Exports", icon: <Container size={40} />, detail: "Fast-track export architecture for high-volume apparel." },
    { name: "Cement & Mining", icon: <Factory size={40} />, detail: "Heavy-lift industrial movement and site-specific logistics." },
    { name: "Maritime & Ports", icon: <Anchor size={40} />, detail: "Deep-water coordination at KPT, Port Qasim, and Gwadar." },
    { name: "Infrastructure", icon: <Construction size={40} />, detail: "Regulatory intelligence for large-scale development projects." }
  ];

  return (
    <section id="about" style={{ padding: '120px 24px', backgroundColor: '#002B5B', color: 'white' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        
        {/* Section Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '80px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '40px' }}>
          <div>
            <h2 style={{ fontSize: '12px', fontWeight: '900', color: '#FF7900', textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: '20px' }}>
              Strategic Verticals
            </h2>
            <h3 style={{ fontSize: '48px', fontWeight: '900', maxWidth: '600px', lineHeight: '1.1' }}>
              Sectors We Empower
            </h3>
          </div>
          <p style={{ maxWidth: '400px', color: 'rgba(255,255,255,0.7)', fontSize: '16px', lineHeight: '1.6' }}>
            We provide sector-specific intelligence that reduces transit delays and ensures 100% regulatory compliance for Pakistan's core industries.
          </p>
        </div>

        {/* Industrial Power Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', backgroundColor: 'rgba(255,255,255,0.1)' }}>
          {sectors.map((sector, index) => (
            <div key={index} style={{ 
              backgroundColor: '#002B5B', 
              padding: '60px 40px', 
              transition: 'all 0.3s ease',
              cursor: 'default'
            }}>
              <div style={{ color: '#FF7900', marginBottom: '30px' }}>
                {sector.icon}
              </div>
              <h4 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '15px' }}>
                {sector.name}
              </h4>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.5' }}>
                {sector.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sectors;