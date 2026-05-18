import React from 'react';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  return (
    <div style={{ backgroundColor: '#0a1628', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif' }}>

      {/* ── HERO BANNER ── */}
      <section style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #1a2f55 100%)',
        padding: '100px 20px 80px',
        textAlign: 'center',
        borderBottom: '3px solid #FF7900'
      }}>
        <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '5px', marginBottom: '20px', textTransform: 'uppercase' }}>
          What We Offer
        </p>
        <h1 style={{ fontSize: '52px', fontWeight: '900', lineHeight: '1.2', marginBottom: '24px' }}>
          End-to-End Logistics<br />
          <span style={{ color: '#FF7900' }}>Services & Solutions</span>
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '18px', maxWidth: '650px', margin: '0 auto', lineHeight: '1.8' }}>
          From maritime coordination to customs clearance and industrial logistics —
          Transways delivers complete supply chain solutions with 100% compliance.
        </p>
      </section>

      {/* ── CORE SERVICES ── */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '100px 20px' }}>
        <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '5px', marginBottom: '16px', textTransform: 'uppercase' }}>
          Core Services
        </p>
        <h2 style={{ fontSize: '40px', fontWeight: '800', marginBottom: '60px' }}>
          Our Service Architecture
        </h2>

        {/* SERVICE 1 */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center',
          marginBottom: '80px', paddingBottom: '80px', borderBottom: '1px solid #1e3a5f'
        }}>
          <div style={{ flex: '1', minWidth: '280px' }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>🚢</div>
            <div style={{ color: '#FF7900', fontSize: '11px', letterSpacing: '3px', marginBottom: '10px', textTransform: 'uppercase' }}>Service 01</div>
            <h3 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '16px' }}>Maritime & Vessel Coordination</h3>
            <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: '1.9', marginBottom: '24px' }}>
              We manage the full spectrum of maritime operations — from vessel chartering
              and husbanding to port-side terminal management. Operating across KPT,
              Port Qasim, and Gwadar, we ensure your cargo moves with precision.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {['Vessel Chartering', 'Ship Husbanding', 'Berth Management', 'Stevedoring', 'Terminal Operations'].map(tag => (
                <span key={tag} style={{
                  backgroundColor: 'rgba(255,121,0,0.12)',
                  color: '#FF7900',
                  fontSize: '11px',
                  padding: '6px 14px',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,121,0,0.3)'
                }}>{tag}</span>
              ))}
            </div>
          </div>
          <div style={{
            flex: '1', minWidth: '280px',
            background: 'linear-gradient(135deg, #0d1f3c, #1a2f55)',
            border: '1px solid #1e3a5f',
            borderLeft: '4px solid #FF7900',
            borderRadius: '12px',
            padding: '36px'
          }}>
            <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '3px', marginBottom: '20px', textTransform: 'uppercase' }}>Ports Covered</p>
            {[
              { port: 'KPT', desc: 'Karachi Port Trust — Deep-water vessel operations' },
              { port: 'Port Qasim', desc: 'Industrial bulk & energy terminal operations' },
              { port: 'Gwadar', desc: 'CPEC & Afghan Transit Trade gateway' },
            ].map(p => (
              <div key={p.port} style={{ marginBottom: '20px', display: 'flex', gap: '14px' }}>
                <div style={{ color: '#FF7900', fontWeight: '900', fontSize: '14px', minWidth: '90px' }}>{p.port}</div>
                <div style={{ color: '#94a3b8', fontSize: '13px', lineHeight: '1.7' }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* SERVICE 2 */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center',
          marginBottom: '80px', paddingBottom: '80px', borderBottom: '1px solid #1e3a5f'
        }}>
          <div style={{
            flex: '1', minWidth: '280px',
            background: 'linear-gradient(135deg, #0d1f3c, #1a2f55)',
            border: '1px solid #1e3a5f',
            borderLeft: '4px solid #FF7900',
            borderRadius: '12px',
            padding: '36px'
          }}>
            <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '3px', marginBottom: '20px', textTransform: 'uppercase' }}>What We Handle</p>
            {[
              { title: 'Regulatory Intelligence', desc: 'Tariff optimization and compliance strategy' },
              { title: 'Afghan Transit Trade', desc: 'Cross-border protocol expertise' },
              { title: 'Import & Export', desc: 'Full documentation and clearance' },
            ].map(i => (
              <div key={i.title} style={{ marginBottom: '20px' }}>
                <div style={{ color: 'white', fontWeight: '700', fontSize: '14px', marginBottom: '4px' }}>✓ {i.title}</div>
                <div style={{ color: '#94a3b8', fontSize: '13px', lineHeight: '1.7' }}>{i.desc}</div>
              </div>
            ))}
          </div>
          <div style={{ flex: '1', minWidth: '280px' }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>📋</div>
            <div style={{ color: '#FF7900', fontSize: '11px', letterSpacing: '3px', marginBottom: '10px', textTransform: 'uppercase' }}>Service 02</div>
            <h3 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '16px' }}>Customs Architecture</h3>
            <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: '1.9', marginBottom: '24px' }}>
              We go beyond simple clearance — we architect your customs strategy.
              Our team provides regulatory intelligence, tariff optimization, and
              full expertise in Afghan Transit Trade and regional cross-border protocols.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {['100% Compliance', 'Tariff Optimization', 'Transit Trade', 'Documentation', 'Duty Management'].map(tag => (
                <span key={tag} style={{
                  backgroundColor: 'rgba(255,121,0,0.12)',
                  color: '#FF7900',
                  fontSize: '11px',
                  padding: '6px 14px',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,121,0,0.3)'
                }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* SERVICE 3 */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center',
          marginBottom: '80px', paddingBottom: '80px', borderBottom: '1px solid #1e3a5f'
        }}>
          <div style={{ flex: '1', minWidth: '280px' }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>🏭</div>
            <div style={{ color: '#FF7900', fontSize: '11px', letterSpacing: '3px', marginBottom: '10px', textTransform: 'uppercase' }}>Service 03</div>
            <h3 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '16px' }}>Industrial & Supply Chain Logistics</h3>
            <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: '1.9', marginBottom: '24px' }}>
              From pharmaceuticals requiring cold-chain integrity to fast-moving textile
              exports and heavy energy infrastructure — we deliver specialized industrial
              logistics tailored to your sector's exact requirements.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {['Cold Chain', 'Textile Exports', 'Oil & Gas', 'Bulk Commodities', 'Sugar & Energy'].map(tag => (
                <span key={tag} style={{
                  backgroundColor: 'rgba(255,121,0,0.12)',
                  color: '#FF7900',
                  fontSize: '11px',
                  padding: '6px 14px',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,121,0,0.3)'
                }}>{tag}</span>
              ))}
            </div>
          </div>
          <div style={{
            flex: '1', minWidth: '280px',
            background: 'linear-gradient(135deg, #0d1f3c, #1a2f55)',
            border: '1px solid #1e3a5f',
            borderLeft: '4px solid #FF7900',
            borderRadius: '12px',
            padding: '36px'
          }}>
            <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '3px', marginBottom: '20px', textTransform: 'uppercase' }}>Industries</p>
            {[
              { icon: '💊', title: 'Pharmaceuticals', desc: 'Temperature-controlled cold chain' },
              { icon: '🧵', title: 'Textiles', desc: 'Fast-track export protocols' },
              { icon: '⚡', title: 'Energy', desc: 'Oil, gas & bulk commodities' },
            ].map(i => (
              <div key={i.title} style={{ display: 'flex', gap: '14px', marginBottom: '20px' }}>
                <div style={{ fontSize: '24px' }}>{i.icon}</div>
                <div>
                  <div style={{ color: 'white', fontWeight: '700', fontSize: '14px', marginBottom: '4px' }}>{i.title}</div>
                  <div style={{ color: '#94a3b8', fontSize: '13px' }}>{i.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SERVICE 4 */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center' }}>
          <div style={{
            flex: '1', minWidth: '280px',
            background: 'linear-gradient(135deg, #0d1f3c, #1a2f55)',
            border: '1px solid #1e3a5f',
            borderLeft: '4px solid #FF7900',
            borderRadius: '12px',
            padding: '36px'
          }}>
            <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '3px', marginBottom: '20px', textTransform: 'uppercase' }}>Digital Features</p>
            {[
              { title: 'Real-Time Tracking', desc: 'End-to-end shipment visibility 24/7' },
              { title: 'Supply Chain Auditing', desc: 'Data-driven optimization reports' },
              { title: 'Compliance Vault', desc: '100% regulatory documentation' },
            ].map(i => (
              <div key={i.title} style={{ marginBottom: '20px' }}>
                <div style={{ color: 'white', fontWeight: '700', fontSize: '14px', marginBottom: '4px' }}>✓ {i.title}</div>
                <div style={{ color: '#94a3b8', fontSize: '13px', lineHeight: '1.7' }}>{i.desc}</div>
              </div>
            ))}
          </div>
          <div style={{ flex: '1', minWidth: '280px' }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>📡</div>
            <div style={{ color: '#FF7900', fontSize: '11px', letterSpacing: '3px', marginBottom: '10px', textTransform: 'uppercase' }}>Service 04</div>
            <h3 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '16px' }}>Digital Supply Chain & Tracking</h3>
            <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: '1.9', marginBottom: '24px' }}>
              Our digital edge sets us apart. We provide real-time shipment visibility,
              supply chain auditing, and a regulatory compliance vault — ensuring every
              client has full transparency and data-driven control over their cargo.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {['Live Tracking', 'Digital Auditing', 'Compliance Vault', 'Data Reports', 'Full Visibility'].map(tag => (
                <span key={tag} style={{
                  backgroundColor: 'rgba(255,121,0,0.12)',
                  color: '#FF7900',
                  fontSize: '11px',
                  padding: '6px 14px',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,121,0,0.3)'
                }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section style={{ background: '#0d1f3c', padding: '100px 20px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '5px', marginBottom: '16px', textAlign: 'center', textTransform: 'uppercase' }}>
            Why Transways
          </p>
          <h2 style={{ fontSize: '40px', fontWeight: '800', textAlign: 'center', marginBottom: '60px' }}>
            The Transways Difference
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', justifyContent: 'center' }}>
            {[
              { icon: '🏆', title: '25+ Years Experience', desc: 'Decades of expertise navigating Pakistan\'s complex logistics landscape.' },
              { icon: '✅', title: '99.8% On-Time Delivery', desc: 'Industry-leading reliability you can build your business around.' },
              { icon: '🔐', title: '100% Compliance', desc: 'Zero compromise on regulatory standards — local and international.' },
              { icon: '📊', title: 'Digital Transparency', desc: 'Real-time tracking and auditing for complete supply chain visibility.' },
            ].map(w => (
              <div key={w.title} style={{
                flex: '1', minWidth: '220px', maxWidth: '260px',
                background: '#1a2f55',
                border: '1px solid #1e3a5f',
                borderTop: '4px solid #FF7900',
                borderRadius: '12px',
                padding: '32px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '40px', marginBottom: '16px' }}>{w.icon}</div>
                <div style={{ fontWeight: '800', fontSize: '16px', marginBottom: '12px' }}>{w.title}</div>
                <div style={{ color: '#94a3b8', fontSize: '13px', lineHeight: '1.8' }}>{w.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        background: 'linear-gradient(135deg, #FF7900, #e06500)',
        padding: '80px 20px',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '36px', fontWeight: '900', marginBottom: '16px', color: 'white' }}>
          Need a Logistics Solution?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '16px', maxWidth: '500px', margin: '0 auto 36px', lineHeight: '1.8' }}>
          Talk to our experts and get a customized freight solution for your business.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => onNavigate('contact')}
            style={{
              backgroundColor: 'white', color: '#FF7900', border: 'none',
              padding: '16px 40px', borderRadius: '6px', fontWeight: '900',
              fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase', cursor: 'pointer'
            }}>
            Get Free Consultation →
          </button>
          <button
            onClick={() => onNavigate('about')}
            style={{
              backgroundColor: 'transparent', color: 'white', border: '2px solid white',
              padding: '16px 40px', borderRadius: '6px', fontWeight: '900',
              fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase', cursor: 'pointer'
            }}>
            About Us
          </button>
        </div>
      </section>

    </div>
  );
}