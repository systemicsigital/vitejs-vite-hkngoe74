import React, { useState, useEffect } from 'react';
import { ArrowRight, Ship, Package, Clock } from 'lucide-react';

const stats = [
  { value: '25+', label: 'Years Experience' },
  { value: '99.8%', label: 'On-Time Delivery' },
  { value: '3', label: 'Major Ports Covered' },
  { value: '500+', label: 'Clients Served' },
];

const Hero = ({ onNavigate }: { onNavigate?: (page: string) => void }) => {
  const [loaded, setLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => { clearTimeout(t); window.removeEventListener('resize', handleResize); };
  }, []);

  return (
    <section style={{ position: 'relative', minHeight: isMobile ? '100vh' : 'calc(100vh - 140px)', backgroundColor: '#001A3A', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>

      {/* Background image */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.pexels.com/photos/1117210/pexels-photo-1117210.jpeg?auto=compress&cs=tinysrgb&w=1920)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.22 }} />

      {/* Gradient */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,43,91,0.95) 0%, rgba(0,26,58,0.85) 50%, rgba(0,0,0,0.7) 100%)' }} />

      {/* Orange bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '6px', height: '100%', backgroundColor: '#FF7900' }} />

      {/* Grid lines */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '80px 80px', pointerEvents: 'none' }} />

      {/* Main content */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1280px', margin: '0 auto', padding: isMobile ? '60px 24px 40px' : '80px 40px 60px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

        {/* Two column on desktop, single on mobile */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? '40px' : '80px', alignItems: 'center' }}>

          {/* Left: Copy */}
          <div style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(255,121,0,0.15)', border: '1px solid rgba(255,121,0,0.3)', borderRadius: '2px', padding: '8px 16px', marginBottom: '24px' }}>
              <Ship size={14} color="#FF7900" />
              <span style={{ fontSize: '11px', fontWeight: '900', color: '#FF7900', textTransform: 'uppercase', letterSpacing: '0.25em' }}>
                Pakistan's Premier Freight Forwarder
              </span>
            </div>

            <h1 style={{ fontSize: isMobile ? '36px' : '60px', fontWeight: '900', color: 'white', lineHeight: '1.05', marginBottom: '20px', fontFamily: 'sans-serif' }}>
              Freight That{' '}
              <span style={{ color: '#FF7900' }}>Moves</span>
              <br />
              Pakistan Forward
            </h1>

            <p style={{ fontSize: isMobile ? '15px' : '17px', color: 'rgba(255,255,255,0.7)', lineHeight: '1.7', marginBottom: '32px', maxWidth: '480px' }}>
              From KPT and Port Qasim to Gwadar and beyond — Transways delivers end-to-end maritime, customs, and industrial logistics with unmatched precision.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                onClick={() => onNavigate && onNavigate('contact')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', backgroundColor: '#FF7900', color: 'white', border: 'none', padding: isMobile ? '14px 24px' : '18px 36px', fontSize: '13px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.15em', cursor: 'pointer', transition: 'background-color 0.2s ease, transform 0.2s ease' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#e66c00'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#FF7900'; }}
              >
                Get a Free Consultation
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => onNavigate && onNavigate('services')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', backgroundColor: 'transparent', color: 'white', border: '1px solid rgba(255,255,255,0.3)', padding: isMobile ? '14px 24px' : '18px 36px', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.15em', cursor: 'pointer' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.7)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.3)'; }}
              >
                Our Services
              </button>
            </div>
          </div>

          {/* Right: Cards — hidden on mobile */}
          {!isMobile && (
            <div style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { icon: <Ship size={22} color="#FF7900" />, title: 'Maritime Coordination', detail: 'KPT · Port Qasim · Gwadar' },
                { icon: <Package size={22} color="#FF7900" />, title: 'Customs Clearance', detail: '100% Regulatory Compliance' },
                { icon: <Clock size={22} color="#FF7900" />, title: 'Real-Time Tracking', detail: 'End-to-end shipment visibility' },
              ].map((card, i) => (
                <div key={i}
                  style={{ display: 'flex', alignItems: 'center', gap: '20px', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '24px 28px', backdropFilter: 'blur(10px)', transition: 'border-color 0.25s ease, background-color 0.25s ease', cursor: 'default', opacity: loaded ? 1 : 0, transform: loaded ? 'translateX(0)' : 'translateX(20px)', transitionDelay: `${0.25 + i * 0.1}s` }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,121,0,0.4)'; (e.currentTarget as HTMLDivElement).style.backgroundColor = 'rgba(255,121,0,0.07)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.1)'; (e.currentTarget as HTMLDivElement).style.backgroundColor = 'rgba(255,255,255,0.05)'; }}
                >
                  <div style={{ width: '48px', height: '48px', backgroundColor: 'rgba(255,121,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {card.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: '15px', fontWeight: '800', color: 'white', marginBottom: '4px' }}>{card.title}</div>
                    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{card.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stats bar */}
        <div style={{ marginTop: isMobile ? '40px' : '80px', paddingTop: '32px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0', opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(16px)', transition: 'opacity 0.7s ease 0.4s, transform 0.7s ease 0.4s' }}>
          {stats.map((stat, i) => (
            <div key={i} style={{ textAlign: 'center', padding: isMobile ? '0 8px' : '0 20px', borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none' }}>
              <div style={{ fontSize: isMobile ? '24px' : '40px', fontWeight: '900', color: '#FF7900', lineHeight: '1', marginBottom: '8px' }}>{stat.value}</div>
              <div style={{ fontSize: isMobile ? '9px' : '12px', fontWeight: '700', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;