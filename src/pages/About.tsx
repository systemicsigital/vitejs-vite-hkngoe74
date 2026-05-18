import React from 'react';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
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
          Who We Are
        </p>
        <h1 style={{ fontSize: '52px', fontWeight: '900', lineHeight: '1.2', marginBottom: '24px' }}>
          Pakistan's Most Trusted<br />
          <span style={{ color: '#FF7900' }}>Freight Forwarder</span>
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '18px', maxWidth: '650px', margin: '0 auto', lineHeight: '1.8' }}>
          Since 1999, Transways has been the backbone of Pakistan's supply chain —
          delivering precision, compliance, and transparency across every shipment.
        </p>
      </section>

      {/* ── STATS ROW ── */}
      <section style={{
        background: '#0d1f3c',
        padding: '60px 20px',
        borderBottom: '1px solid #1e3a5f'
      }}>
        <div style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '60px'
        }}>
          {[
            { number: '25+', label: 'Years Experience' },
            { number: '99.8%', label: 'On-Time Delivery' },
            { number: '3', label: 'Major Ports Covered' },
            { number: '500+', label: 'Clients Served' },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '52px', fontWeight: '900', color: '#FF7900', lineHeight: '1' }}>
                {stat.number}
              </div>
              <div style={{ color: '#94a3b8', fontSize: '12px', letterSpacing: '3px', marginTop: '12px', textTransform: 'uppercase' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── OUR STORY ── */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '100px 20px', display: 'flex', flexWrap: 'wrap', gap: '60px', alignItems: 'center' }}>
        <div style={{ flex: '1', minWidth: '300px' }}>
          <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '5px', marginBottom: '16px', textTransform: 'uppercase' }}>
            Our Story
          </p>
          <h2 style={{ fontSize: '40px', fontWeight: '800', marginBottom: '24px', lineHeight: '1.3' }}>
            Architecting Transparent<br />
            <span style={{ color: '#FF7900' }}>Supply Chain Systems</span>
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '16px', lineHeight: '1.9', marginBottom: '20px' }}>
            Founded in 1999, Transways began with a single mission — to bring reliability
            and transparency to Pakistan's complex freight landscape. Over 25 years, we have
            grown into the country's premier logistics partner, trusted by 500+ clients
            across industries.
          </p>
          <p style={{ color: '#94a3b8', fontSize: '16px', lineHeight: '1.9' }}>
            From life-saving pharmaceuticals requiring cold-chain integrity, to large-scale
            energy infrastructure and fast-moving textile exports — we engineer supply chain
            solutions that meet global standards while navigating local realities.
          </p>
        </div>

        {/* RIGHT SIDE HIGHLIGHT BOX */}
        <div style={{ flex: '1', minWidth: '280px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #1a2f55, #0d1f3c)',
            border: '1px solid #1e3a5f',
            borderLeft: '4px solid #FF7900',
            borderRadius: '12px',
            padding: '40px'
          }}>
            <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '3px', marginBottom: '24px', textTransform: 'uppercase' }}>
              Our Core Values
            </p>
            {[
              { icon: '🎯', title: 'Precision', desc: 'Every shipment planned and executed with zero tolerance for error.' },
              { icon: '🔒', title: 'Compliance', desc: '100% adherence to international maritime and local port authority standards.' },
              { icon: '👁️', title: 'Transparency', desc: 'Real-time digital tracking and supply chain visibility for every client.' },
              { icon: '🤝', title: 'Partnership', desc: 'Long-term relationships built on trust, not just transactions.' },
            ].map((v) => (
              <div key={v.title} style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                <div style={{ fontSize: '24px', marginTop: '2px' }}>{v.icon}</div>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '15px', marginBottom: '6px' }}>{v.title}</div>
                  <div style={{ color: '#94a3b8', fontSize: '13px', lineHeight: '1.7' }}>{v.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRI-PORT ADVANTAGE ── */}
      <section style={{ background: '#0d1f3c', padding: '100px 20px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '5px', marginBottom: '16px', textAlign: 'center', textTransform: 'uppercase' }}>
            Strategic Geography
          </p>
          <h2 style={{ fontSize: '40px', fontWeight: '800', textAlign: 'center', marginBottom: '16px' }}>
            The Tri-Port Advantage
          </h2>
          <p style={{ color: '#94a3b8', textAlign: 'center', maxWidth: '600px', margin: '0 auto 60px', lineHeight: '1.8' }}>
            Operating across Pakistan's three most strategic ports gives our clients
            unmatched reach and flexibility.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', justifyContent: 'center' }}>
            {[
              {
                port: 'KPT',
                full: 'Karachi Port Trust',
                tag: 'Deep-Water Operations',
                desc: 'Deep-water vessel coordination, stevedoring, and specialized berth management for high-volume cargo.',
                color: '#FF7900'
              },
              {
                port: 'Port Qasim',
                full: 'Industrial Gateway',
                tag: 'Bulk & Energy',
                desc: 'Industrial-scale bulk commodity handling, energy logistics, and terminal-to-factory operations.',
                color: '#FF7900'
              },
              {
                port: 'Gwadar',
                full: 'CPEC Strategic Hub',
                tag: 'Afghan Transit Trade',
                desc: 'Gateway for CPEC-aligned Afghan Transit Trade and regional infrastructure cargo corridors.',
                color: '#FF7900'
              },
            ].map((p) => (
              <div key={p.port} style={{
                background: '#1a2f55',
                border: '1px solid #1e3a5f',
                borderTop: '4px solid #FF7900',
                borderRadius: '12px',
                padding: '40px 32px',
                flex: '1',
                minWidth: '280px',
                maxWidth: '340px',
              }}>
                <div style={{ color: '#FF7900', fontSize: '28px', fontWeight: '900', marginBottom: '4px' }}>{p.port}</div>
                <div style={{ color: 'white', fontWeight: '700', fontSize: '16px', marginBottom: '8px' }}>{p.full}</div>
                <div style={{
                  display: 'inline-block',
                  backgroundColor: 'rgba(255,121,0,0.15)',
                  color: '#FF7900',
                  fontSize: '10px',
                  letterSpacing: '2px',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  marginBottom: '20px',
                  textTransform: 'uppercase'
                }}>{p.tag}</div>
                <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: '1.8' }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VERTICAL SPECIALIZATIONS ── */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '100px 20px' }}>
        <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '5px', marginBottom: '16px', textTransform: 'uppercase' }}>
          Industries We Serve
        </p>
        <h2 style={{ fontSize: '40px', fontWeight: '800', marginBottom: '48px' }}>
          Vertical Specializations
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
          {[
            {
              icon: '💊',
              title: 'Pharmaceuticals',
              subtitle: 'Life-Science Logistics',
              desc: 'End-to-end temperature-controlled cold chain integrity with high-compliance customs clearing for time-sensitive medical imports and exports.'
            },
            {
              icon: '🧵',
              title: 'Textiles',
              subtitle: 'Fast-Track Export',
              desc: 'Prioritized export protocols for Pakistan\'s leading industrial sector with full supply chain visibility to meet global retail lead times.'
            },
            {
              icon: '⚡',
              title: 'Energy & Bulk',
              subtitle: 'Industrial Heavyweight',
              desc: 'Specialized handling for Oil & Gas, Sugar, and Energy infrastructure. Bulk cargo stevedoring and terminal-to-factory logistics.'
            },
            {
              icon: '🏗️',
              title: 'Project Cargo',
              subtitle: 'Special & OOG',
              desc: 'Heavy-lift and out-of-gauge engineering for institutional infrastructure. Integrated stevedoring and heavy-transport solutions.'
            },
          ].map((s) => (
            <div key={s.title} style={{
              flex: '1',
              minWidth: '240px',
              background: '#0d1f3c',
              border: '1px solid #1e3a5f',
              borderRadius: '12px',
              padding: '32px',
              transition: 'border-color 0.3s'
            }}>
              <div style={{ fontSize: '36px', marginBottom: '16px' }}>{s.icon}</div>
              <div style={{ color: '#FF7900', fontSize: '11px', letterSpacing: '3px', marginBottom: '8px', textTransform: 'uppercase' }}>{s.subtitle}</div>
              <div style={{ fontWeight: '800', fontSize: '18px', marginBottom: '12px' }}>{s.title}</div>
              <p style={{ color: '#94a3b8', fontSize: '13px', lineHeight: '1.8' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        background: 'linear-gradient(135deg, #FF7900, #e06500)',
        padding: '80px 20px',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '36px', fontWeight: '900', marginBottom: '16px', color: 'white' }}>
          Ready to Move Cargo?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '16px', marginBottom: '36px', maxWidth: '500px', margin: '0 auto 36px' }}>
          Talk to our logistics experts today and get a customized supply chain solution.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => onNavigate('contact')}
            style={{
              backgroundColor: 'white',
              color: '#FF7900',
              border: 'none',
              padding: '16px 40px',
              borderRadius: '6px',
              fontWeight: '900',
              fontSize: '13px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              cursor: 'pointer'
            }}>
            Get Free Consultation →
          </button>
          <button
            onClick={() => onNavigate('services')}
            style={{
              backgroundColor: 'transparent',
              color: 'white',
              border: '2px solid white',
              padding: '16px 40px',
              borderRadius: '6px',
              fontWeight: '900',
              fontSize: '13px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              cursor: 'pointer'
            }}>
            Our Services
          </button>
        </div>
      </section>

    </div>
  );
}