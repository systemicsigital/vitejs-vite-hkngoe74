import React from 'react';

const AboutSection = () => {
  return (
    <section style={{ backgroundColor: '#ffffff', padding: '80px 40px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

        {/* Label */}
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <span style={{
            display: 'inline-block',
            backgroundColor: 'rgba(255,121,0,0.1)',
            color: '#FF7900',
            fontSize: '11px',
            fontWeight: '900',
            padding: '8px 20px',
            border: '1px solid rgba(255,121,0,0.3)',
            textTransform: 'uppercase',
            letterSpacing: '0.25em',
          }}>
            Who We Are
          </span>
        </div>

        {/* Heading */}
        <h2 style={{
          textAlign: 'center',
          fontSize: '40px',
          fontWeight: '900',
          color: '#001A3A',
          marginBottom: '16px',
        }}>
          Pakistan's Most Trusted{' '}
          <span style={{ color: '#FF7900' }}>Logistics Partner</span>
        </h2>

        {/* Subtext */}
        <p style={{
          textAlign: 'center',
          color: '#6b7280',
          fontSize: '16px',
          lineHeight: '1.7',
          maxWidth: '600px',
          margin: '0 auto 60px',
        }}>
          For over 25 years, TransWays SCM has been delivering end-to-end
          supply chain solutions across Pakistan, Afghanistan, and the MENA
          region with precision and unmatched expertise.
        </p>

        {/* Two Columns */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
        }}>

          {/* Left - Dark Card */}
          <div style={{ position: 'relative' }}>
            <div style={{
              backgroundColor: '#001A3A',
              borderRadius: '12px',
              padding: '40px',
            }}>
              <p style={{
                fontSize: '17px',
                lineHeight: '1.8',
                color: 'rgba(255,255,255,0.75)',
                fontStyle: 'italic',
              }}>
                "At TransWays-SCM, we pledge to provide distinctive quality
                and unparalleled customer service to gain the respect and
                trust of our customers, suppliers, and partner vendors."
              </p>
              <div style={{
                marginTop: '28px',
                paddingTop: '24px',
                borderTop: '1px solid rgba(255,255,255,0.15)',
              }}>
                <p style={{
                  color: '#FF7900',
                  fontWeight: '800',
                  fontSize: '13px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                }}>
                  Our Mission
                </p>
                <p style={{
                  color: 'rgba(255,255,255,0.55)',
                  fontSize: '14px',
                  marginTop: '8px',
                  lineHeight: '1.6',
                }}>
                  Escalating shipping and logistics across MENA, Afghanistan,
                  Pakistan, and Africa to world-class standards.
                </p>
              </div>
            </div>

            {/* Orange Badge */}
            <div style={{
              position: 'absolute',
              bottom: '-20px',
              right: '-20px',
              backgroundColor: '#FF7900',
              borderRadius: '8px',
              padding: '20px 24px',
              textAlign: 'center',
            }}>
              <p style={{ color: 'white', fontWeight: '900', fontSize: '28px', lineHeight: '1' }}>25+</p>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '12px', marginTop: '4px' }}>Years Experience</p>
            </div>
          </div>

          {/* Right - 4 Points */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {[
              { icon: '🌐', title: 'Global Logistics Provider', desc: 'Covering ocean freight, air freight, customs brokerage, warehousing, and 5PL services for over 12 years globally.' },
              { icon: '🚚', title: 'Door-to-Door Solutions', desc: "Fully customized logistics from port to factory. We don't just move cargo — we support your financial and operational targets." },
              { icon: '✅', title: '100% Regulatory Compliance', desc: 'Member of FIATA, PIFFA, KCCI, and UN Global Impact. Operating from all major custom stations across Pakistan.' },
              { icon: '📡', title: 'Real-Time Digital Visibility', desc: 'End-to-end shipment tracking with digital supply chain auditing and data-driven optimization tools.' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  backgroundColor: 'rgba(255,121,0,0.1)',
                  border: '1px solid rgba(255,121,0,0.2)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  flexShrink: 0,
                }}>
                  {item.icon}
                </div>
                <div>
                  <h4 style={{ fontWeight: '800', color: '#001A3A', fontSize: '15px', marginBottom: '6px' }}>
                    {item.title}
                  </h4>
                  <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: '1.6' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;