import React, { useEffect, useRef, useState } from 'react';
import Hero from '../components/sections/Hero';

const useFadeIn = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
};

const useCounter = (target: number, visible: boolean) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = target / (1800 / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [visible, target]);
  return count;
};

const isMobileWidth = () => window.innerWidth <= 768;

const LiveDataBanner = () => {
  const [data, setData] = useState<{ exports: string; year: string; growth: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(isMobileWidth());

  useEffect(() => {
    const handleResize = () => setIsMobile(isMobileWidth());
    window.addEventListener('resize', handleResize);
    const fetchData = async () => {
      try {
        const res = await fetch('https://api.worldbank.org/v2/country/PK/indicator/NE.EXP.GNFS.CD?format=json&mrv=2');
        const json = await res.json();
        const latest = json[1][0];
        const prev = json[1][1];
        setData({ exports: (latest.value / 1e9).toFixed(1), year: latest.date, growth: (((latest.value - prev.value) / prev.value) * 100).toFixed(1) });
      } catch {
        setData({ exports: '31.8', year: '2023', growth: '+4.2' });
      } finally { setLoading(false); }
    };
    fetchData();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ backgroundColor: '#FF7900', padding: '12px 24px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: isMobile ? '16px' : '40px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '8px', height: '8px', backgroundColor: 'white', borderRadius: '50%' }} />
          <span style={{ color: 'white', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Live Data</span>
        </div>
        {loading ? <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '13px' }}>Loading...</span> : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '11px', textTransform: 'uppercase' }}>Pakistan Exports {data?.year}</span>
              <span style={{ color: 'white', fontSize: '15px', fontWeight: '900' }}>${data?.exports}B USD</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '11px', textTransform: 'uppercase' }}>YoY Growth</span>
              <span style={{ color: 'white', fontSize: '15px', fontWeight: '900' }}>{data?.growth}%</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '11px', textTransform: 'uppercase' }}>Source</span>
              <span style={{ color: 'white', fontSize: '13px', fontWeight: '700' }}>World Bank</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const AboutSection = () => {
  const { ref, visible } = useFadeIn();
  const [isMobile, setIsMobile] = useState(isMobileWidth());
  useEffect(() => {
    const h = () => setIsMobile(isMobileWidth());
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  const points = [
    { icon: (<svg width="24" height="24" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>), title: 'Global Logistics Provider', desc: 'Covering ocean freight, air freight, customs brokerage, warehousing, and 5PL services for over 12 years globally.' },
    { icon: (<svg width="24" height="24" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 5v3h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>), title: 'Door-to-Door Solutions', desc: "Fully customized logistics from port to factory. We don't just move cargo — we support your financial and operational targets." },
    { icon: (<svg width="24" height="24" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>), title: '100% Regulatory Compliance', desc: 'Member of FIATA, PIFFA, KCCI, and UN Global Impact. Operating from all major custom stations across Pakistan.' },
    { icon: (<svg width="24" height="24" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>), title: 'Real-Time Digital Visibility', desc: 'End-to-end shipment tracking with digital supply chain auditing and data-driven optimization tools.' },
  ];

  return (
    <section ref={ref} style={{ backgroundColor: '#ffffff', padding: isMobile ? '60px 24px' : '80px 40px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <span style={{ display: 'inline-block', backgroundColor: 'rgba(255,121,0,0.1)', color: '#FF7900', fontSize: '11px', fontWeight: '900', padding: '8px 20px', border: '1px solid rgba(255,121,0,0.3)', textTransform: 'uppercase', letterSpacing: '0.25em' }}>Who We Are</span>
        </div>
        <h2 style={{ textAlign: 'center', fontSize: isMobile ? '28px' : '40px', fontWeight: '900', color: '#001A3A', marginBottom: '16px', lineHeight: '1.2' }}>
          Pakistan's Most Trusted <span style={{ color: '#FF7900' }}>Logistics Partner</span>
        </h2>
        <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '16px', lineHeight: '1.7', maxWidth: '600px', margin: '0 auto 48px' }}>
          For over 25 years, Transways has been delivering end-to-end supply chain solutions across Pakistan, Afghanistan, and the MENA region.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? '40px' : '60px', alignItems: 'start' }}>
          <div style={{ backgroundColor: '#001A3A', borderRadius: '12px', padding: isMobile ? '28px' : '40px' }}>
            <p style={{ fontSize: '16px', lineHeight: '1.8', color: 'rgba(255,255,255,0.75)', fontStyle: 'italic' }}>
              "At Transways, we pledge to provide distinctive quality and unparalleled customer service to gain the respect and trust of our customers, suppliers, and partner vendors."
            </p>
            <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
              <p style={{ color: '#FF7900', fontWeight: '800', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Our Mission</p>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '14px', marginTop: '8px', lineHeight: '1.6' }}>
                Escalating shipping and logistics across MENA, Afghanistan, Pakistan, and Africa to world-class standards.
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {points.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ width: '48px', height: '48px', backgroundColor: 'rgba(255,121,0,0.08)', border: '1px solid rgba(255,121,0,0.2)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <h4 style={{ fontWeight: '800', color: '#001A3A', fontSize: '15px', marginBottom: '4px' }}>{item.title}</h4>
                  <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: '1.6' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  const { ref, visible } = useFadeIn();
  const [isMobile, setIsMobile] = useState(isMobileWidth());
  useEffect(() => {
    const h = () => setIsMobile(isMobileWidth());
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  const services = [
    { icon: (<svg width="28" height="28" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 17l2-10h14l2 10H3z"/><path d="M7 17v2a1 1 0 001 1h8a1 1 0 001-1v-2"/></svg>), title: 'Sea Freight', desc: 'Full container and vessel chartering across MENA and South Asia.' },
    { icon: (<svg width="28" height="28" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.5H2M5 20h14M2 16.5l3-9h14l3 9"/><path d="M9 7.5V4a1 1 0 011-1h4a1 1 0 011 1v3.5"/></svg>), title: 'Air Freight', desc: 'Direct IATA cargo agent offering air consolidation to all major global business hubs.' },
    { icon: (<svg width="28" height="28" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 5v3h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>), title: 'Afghan Logistics', desc: 'Specialized intra-Afghan trucking, PAKGLOC routes, and government defence logistics.' },
    { icon: (<svg width="28" height="28" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>), title: 'Customs Clearance', desc: 'Country-wide license covering all major custom stations including Karachi, Lahore and Gwadar.' },
    { icon: (<svg width="28" height="28" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>), title: 'Project Cargo', desc: 'Heavy-lift and out-of-gauge cargo including oil rigs, gas plants, and construction equipment.' },
    { icon: (<svg width="28" height="28" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg>), title: 'Warehousing', desc: 'Modern warehousing with packaging, labeling, QAQC and 100 plus de-consolidation points globally.' },
  ];

  return (
    <section ref={ref} style={{ backgroundColor: '#f8f9fa', padding: isMobile ? '60px 24px' : '80px 40px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <span style={{ display: 'inline-block', backgroundColor: 'rgba(255,121,0,0.1)', color: '#FF7900', fontSize: '11px', fontWeight: '900', padding: '8px 20px', border: '1px solid rgba(255,121,0,0.3)', textTransform: 'uppercase', letterSpacing: '0.25em' }}>What We Do</span>
        </div>
        <h2 style={{ textAlign: 'center', fontSize: isMobile ? '28px' : '40px', fontWeight: '900', color: '#001A3A', marginBottom: '16px', lineHeight: '1.2' }}>
          Our Core <span style={{ color: '#FF7900' }}>Services</span>
        </h2>
        <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '16px', lineHeight: '1.7', maxWidth: '600px', margin: '0 auto 48px' }}>
          From sea and air freight to customs clearance and warehousing — Transways covers every step of your supply chain.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '20px' }}>
          {services.map((service, i) => (
            <div key={i}
              style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '28px', border: '1px solid rgba(0,0,0,0.06)', transition: 'box-shadow 0.2s ease, transform 0.2s ease', cursor: 'default', opacity: visible ? 1 : 0, transitionDelay: `${i * 0.08}s` }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 30px rgba(0,0,0,0.08)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; }}
            >
              <div style={{ width: '52px', height: '52px', backgroundColor: 'rgba(255,121,0,0.08)', border: '1px solid rgba(255,121,0,0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>{service.icon}</div>
              <h3 style={{ fontWeight: '800', color: '#001A3A', fontSize: '16px', marginBottom: '8px' }}>{service.title}</h3>
              <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: '1.7' }}>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TriPortSection = () => {
  const { ref, visible } = useFadeIn();
  const [isMobile, setIsMobile] = useState(isMobileWidth());
  useEffect(() => {
    const h = () => setIsMobile(isMobileWidth());
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  const ports = [
    { name: 'KPT', full: 'Karachi Port Trust', desc: 'Deep-water vessel coordination, stevedoring, and specialized berth management for Pakistans busiest port.', features: ['Deep-water vessels', 'Stevedoring', 'Berth management'] },
    { name: 'Port Qasim', full: 'Port Muhammad Bin Qasim', desc: 'Industrial-scale bulk commodity handling, energy logistics, and terminal operations for heavy industry.', features: ['Bulk commodities', 'Energy logistics', 'Terminal operations'] },
    { name: 'Gwadar', full: 'Gwadar Port', desc: 'Strategic CPEC hub for Afghan Transit Trade and regional infrastructure cargo under the Belt and Road Initiative.', features: ['CPEC corridor', 'Afghan transit trade', 'Regional infrastructure'] },
  ];

  return (
    <section ref={ref} style={{ backgroundColor: '#001A3A', padding: isMobile ? '60px 24px' : '80px 40px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <span style={{ display: 'inline-block', backgroundColor: 'rgba(255,121,0,0.15)', color: '#FF7900', fontSize: '11px', fontWeight: '900', padding: '8px 20px', border: '1px solid rgba(255,121,0,0.3)', textTransform: 'uppercase', letterSpacing: '0.25em' }}>Our Reach</span>
        </div>
        <h2 style={{ textAlign: 'center', fontSize: isMobile ? '28px' : '40px', fontWeight: '900', color: '#ffffff', marginBottom: '16px', lineHeight: '1.2' }}>
          The Tri-Port <span style={{ color: '#FF7900' }}>Advantage</span>
        </h2>
        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)', fontSize: '16px', lineHeight: '1.7', maxWidth: '600px', margin: '0 auto 48px' }}>
          Transways operates across Pakistan's 3 major ports giving your cargo unmatched coverage and flexibility.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '20px' }}>
          {ports.map((port, i) => (
            <div key={i}
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '28px', transition: 'border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,121,0,0.4)'; (e.currentTarget as HTMLDivElement).style.backgroundColor = 'rgba(255,121,0,0.07)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.1)'; (e.currentTarget as HTMLDivElement).style.backgroundColor = 'rgba(255,255,255,0.05)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; }}
            >
              <span style={{ display: 'inline-block', backgroundColor: '#FF7900', color: 'white', fontSize: '12px', fontWeight: '900', padding: '4px 14px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>{port.name}</span>
              <h3 style={{ fontWeight: '800', color: '#ffffff', fontSize: '18px', marginBottom: '10px' }}>{port.full}</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', lineHeight: '1.7', marginBottom: '16px' }}>{port.desc}</p>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {port.features.map((f, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '6px', height: '6px', backgroundColor: '#FF7900', borderRadius: '50%', flexShrink: 0 }} />
                    <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SectorsSection = () => {
  const { ref, visible } = useFadeIn();
  const [isMobile, setIsMobile] = useState(isMobileWidth());
  useEffect(() => {
    const h = () => setIsMobile(isMobileWidth());
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  const sectors = [
    { icon: (<svg width="28" height="28" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>), tag: 'Life-Science Logistics', title: 'Pharmaceuticals', desc: 'End-to-end cold chain integrity for temperature-controlled medical imports and exports with 100% compliance.' },
    { icon: (<svg width="28" height="28" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>), tag: 'Fast-Track Export', title: 'Textiles', desc: 'Prioritized export protocols for Pakistan leading industrial sector with global retail lead time compliance.' },
    { icon: (<svg width="28" height="28" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>), tag: 'Industrial Heavyweight', title: 'Energy and Bulk', desc: 'Specialized handling for oil, gas, sugar, and energy sector infrastructure with bulk cargo stevedoring.' },
    { icon: (<svg width="28" height="28" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>), tag: 'Secure Logistics', title: 'Government and Defence', desc: 'Tailor-made supply chain solutions for government and defence sector with synchronized handling systems.' },
    { icon: (<svg width="28" height="28" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>), tag: 'Project Infrastructure', title: 'Construction', desc: 'Heavy-lift engineering for institutional infrastructure projects including power plants and hospital builds.' },
    { icon: (<svg width="28" height="28" fill="none" stroke="#FF7900" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>), tag: 'Aid and Relief', title: 'Humanitarian Aid', desc: 'Specialized warehousing and distribution for NGO, aid and relief cargo across Afghanistan and Pakistan.' },
  ];

  return (
    <section ref={ref} style={{ backgroundColor: '#ffffff', padding: isMobile ? '60px 24px' : '80px 40px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <span style={{ display: 'inline-block', backgroundColor: 'rgba(255,121,0,0.1)', color: '#FF7900', fontSize: '11px', fontWeight: '900', padding: '8px 20px', border: '1px solid rgba(255,121,0,0.3)', textTransform: 'uppercase', letterSpacing: '0.25em' }}>Industries</span>
        </div>
        <h2 style={{ textAlign: 'center', fontSize: isMobile ? '28px' : '40px', fontWeight: '900', color: '#001A3A', marginBottom: '16px', lineHeight: '1.2' }}>
          Sectors We <span style={{ color: '#FF7900' }}>Serve</span>
        </h2>
        <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '16px', lineHeight: '1.7', maxWidth: '600px', margin: '0 auto 48px' }}>
          From pharmaceuticals to energy — Transways has deep expertise across Pakistan's most critical industries.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '20px' }}>
          {sectors.map((sector, i) => (
            <div key={i}
              style={{ backgroundColor: '#f8f9fa', borderRadius: '12px', padding: '28px', border: '1px solid rgba(0,0,0,0.06)', transition: 'box-shadow 0.2s ease, transform 0.2s ease', cursor: 'default', opacity: visible ? 1 : 0, transitionDelay: `${i * 0.08}s` }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 30px rgba(0,0,0,0.08)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; }}
            >
              <div style={{ width: '52px', height: '52px', backgroundColor: 'rgba(255,121,0,0.08)', border: '1px solid rgba(255,121,0,0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>{sector.icon}</div>
              <span style={{ display: 'inline-block', backgroundColor: 'rgba(255,121,0,0.1)', color: '#FF7900', fontSize: '10px', fontWeight: '800', padding: '3px 10px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>{sector.tag}</span>
              <h3 style={{ fontWeight: '800', color: '#001A3A', fontSize: '16px', marginBottom: '8px' }}>{sector.title}</h3>
              <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: '1.7' }}>{sector.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyUsSection = () => {
  const { ref, visible } = useFadeIn();
  const [isMobile, setIsMobile] = useState(isMobileWidth());
  useEffect(() => {
    const h = () => setIsMobile(isMobileWidth());
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  const c1 = useCounter(25, visible);
  const c2 = useCounter(998, visible);
  const c3 = useCounter(500, visible);
  const c4 = useCounter(3, visible);

  const reasons = [
    { number: '01', title: '25+ Years Experience', desc: 'Over two decades of proven expertise in maritime, customs, and industrial logistics across Pakistan.' },
    { number: '02', title: '99.8% On-Time Delivery', desc: 'Industry-leading delivery record backed by real-time tracking and proactive shipment management.' },
    { number: '03', title: 'Digital Supply Chain', desc: 'End-to-end visibility with digital auditing tools and data-driven optimization for every shipment.' },
    { number: '04', title: '500+ Clients Served', desc: 'Trusted by leading textile mills, energy companies, pharmaceutical firms, and government institutions.' },
  ];

  return (
    <section ref={ref} style={{ backgroundColor: '#f8f9fa', padding: isMobile ? '60px 24px' : '80px 40px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <span style={{ display: 'inline-block', backgroundColor: 'rgba(255,121,0,0.1)', color: '#FF7900', fontSize: '11px', fontWeight: '900', padding: '8px 20px', border: '1px solid rgba(255,121,0,0.3)', textTransform: 'uppercase', letterSpacing: '0.25em' }}>Our Edge</span>
        </div>
        <h2 style={{ textAlign: 'center', fontSize: isMobile ? '28px' : '40px', fontWeight: '900', color: '#001A3A', marginBottom: '32px', lineHeight: '1.2' }}>
          Why Choose <span style={{ color: '#FF7900' }}>Transways</span>
        </h2>
        <div style={{ backgroundColor: '#001A3A', borderRadius: '12px', padding: isMobile ? '28px 16px' : '40px', marginBottom: '32px', display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: '0' }}>
          {[
            { value: `${c1}+`, label: 'Years Experience' },
            { value: `${(c2 / 10).toFixed(1)}%`, label: 'On-Time Delivery' },
            { value: `${c3}+`, label: 'Clients Served' },
            { value: `${c4}`, label: 'Major Ports' },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: 'center', padding: isMobile ? '16px 8px' : '0 20px', borderRight: isMobile ? (i % 2 === 0 ? '1px solid rgba(255,255,255,0.1)' : 'none') : (i < 3 ? '1px solid rgba(255,255,255,0.1)' : 'none'), borderBottom: isMobile && i < 2 ? '1px solid rgba(255,255,255,0.1)' : 'none' }}>
              <div style={{ fontSize: isMobile ? '28px' : '40px', fontWeight: '900', color: '#FF7900', lineHeight: '1', marginBottom: '8px' }}>{stat.value}</div>
              <div style={{ fontSize: isMobile ? '10px' : '12px', fontWeight: '700', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{stat.label}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: '20px' }}>
          {reasons.map((item, i) => (
            <div key={i} style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '28px', border: '1px solid rgba(0,0,0,0.06)', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '32px', fontWeight: '900', color: 'rgba(255,121,0,0.15)', lineHeight: '1', flexShrink: 0 }}>{item.number}</span>
              <div>
                <h3 style={{ fontWeight: '800', color: '#001A3A', fontSize: '16px', marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: '1.7' }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ClientsSection = () => {
  const { ref, visible } = useFadeIn();
  const [isMobile, setIsMobile] = useState(isMobileWidth());
  useEffect(() => {
    const h = () => setIsMobile(isMobileWidth());
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  const clients = ['Gadoon Textile Mills', 'Liberty Mills', 'Indigo Textiles', 'Chhipa Textile', 'Boom Textile', 'Silver Textile', 'Umer Textile', 'Pak Apparels', 'Lucky Cement', 'DP World', 'Procon Engineering', 'Pakistan Vehicle Engineering'];

  return (
    <section ref={ref} style={{ backgroundColor: '#001A3A', padding: isMobile ? '60px 24px' : '80px 40px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <span style={{ display: 'inline-block', backgroundColor: 'rgba(255,121,0,0.15)', color: '#FF7900', fontSize: '11px', fontWeight: '900', padding: '8px 20px', border: '1px solid rgba(255,121,0,0.3)', textTransform: 'uppercase', letterSpacing: '0.25em' }}>Trusted By</span>
        </div>
        <h2 style={{ textAlign: 'center', fontSize: isMobile ? '28px' : '40px', fontWeight: '900', color: '#ffffff', marginBottom: '16px', lineHeight: '1.2' }}>
          Our <span style={{ color: '#FF7900' }}>Clients</span>
        </h2>
        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)', fontSize: '16px', lineHeight: '1.7', maxWidth: '600px', margin: '0 auto 48px' }}>
          Trusted by 500 plus companies across textiles, energy, construction, and government sectors.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: '12px' }}>
          {clients.map((client, i) => (
            <div key={i}
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '16px', textAlign: 'center', transition: 'background-color 0.2s ease, border-color 0.2s ease', opacity: visible ? 1 : 0, transitionDelay: `${i * 0.05}s` }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.backgroundColor = 'rgba(255,121,0,0.1)'; (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,121,0,0.3)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.backgroundColor = 'rgba(255,255,255,0.05)'; (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.1)'; }}
            >
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '13px', fontWeight: '700' }}>{client}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactCTA = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const { ref, visible } = useFadeIn();
  const [isMobile, setIsMobile] = useState(isMobileWidth());
  useEffect(() => {
    const h = () => setIsMobile(isMobileWidth());
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  return (
    <section ref={ref} style={{ backgroundColor: '#FF7900', padding: isMobile ? '60px 24px' : '80px 40px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: isMobile ? '28px' : '40px', fontWeight: '900', color: '#ffffff', marginBottom: '20px', lineHeight: '1.2' }}>Ready to Move Your Cargo?</h2>
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: isMobile ? '16px' : '18px', lineHeight: '1.7', marginBottom: '36px' }}>
          Get a free consultation from Pakistan's most trusted freight forwarding team. We respond within 24 hours.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => onNavigate('contact')} style={{ backgroundColor: '#ffffff', color: '#FF7900', border: 'none', padding: isMobile ? '14px 28px' : '18px 40px', fontSize: '13px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.15em', borderRadius: '4px', cursor: 'pointer', width: isMobile ? '100%' : 'auto' }}>
            Get Free Consultation
          </button>
          <button onClick={() => onNavigate('services')} style={{ backgroundColor: 'transparent', color: '#ffffff', border: '2px solid rgba(255,255,255,0.6)', padding: isMobile ? '14px 28px' : '18px 40px', fontSize: '13px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.15em', borderRadius: '4px', cursor: 'pointer', width: isMobile ? '100%' : 'auto' }}>
            View Our Services
          </button>
        </div>
        <div style={{ marginTop: '40px', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: isMobile ? '16px' : '48px' }}>
          {[
            { label: 'Call Us', value: '0092-322-2783459' },
            { label: 'Email Us', value: 'info@transways.com' },
            { label: 'Head Office', value: 'Karachi, Pakistan' },
          ].map((item, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <p style={{ color: '#ffffff', fontSize: '13px', opacity: 0.85 }}>{item.label}</p>
              <p style={{ color: '#ffffff', fontWeight: '800', fontSize: '15px' }}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function Home({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div>
      <Hero onNavigate={onNavigate} />
      <LiveDataBanner />
      <AboutSection />
      <ServicesSection />
      <TriPortSection />
      <SectorsSection />
      <WhyUsSection />
      <ClientsSection />
      <ContactCTA onNavigate={onNavigate} />
    </div>
  );
}