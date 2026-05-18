import React, { useState, useEffect } from 'react';
import { Phone, Mail, ChevronDown, Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const policyPages = ['privacy', 'terms'];

const Navbar = ({ onNavigate, currentPage }: NavbarProps) => {
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCtaOpen, setIsCtaOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setIsMobileOpen(false);
    setIsPolicyOpen(false);
    setIsCtaOpen(false);
  };

  const handleWhatsApp = () => {
    setIsCtaOpen(false);
    window.open('https://wa.me/922322783459', '_blank');
  };

  const handleEmail = () => {
    setIsCtaOpen(false);
    window.open('https://mail.google.com/mail/?view=cm&to=info@transways-scm.com', '_blank');
  };

  const btnStyle = (page: string) => ({
    padding: '10px 15px',
    fontSize: '13px',
    fontWeight: 'bold' as const,
    color: currentPage === page ? '#FF7900' : '#002B5B',
    textTransform: 'uppercase' as const,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    borderBottom: currentPage === page ? '2px solid #FF7900' : '2px solid transparent',
  });

  const mobileBtnStyle = (page: string) => ({
    display: 'block',
    width: '100%',
    textAlign: 'left' as const,
    padding: '14px 0',
    fontSize: '14px',
    fontWeight: '700' as const,
    color: currentPage === page ? '#FF7900' : '#002B5B',
    background: 'none',
    border: 'none',
    borderBottom: '1px solid #f1f5f9',
    cursor: 'pointer',
    textTransform: 'uppercase' as const,
    letterSpacing: '1px',
  });

  const policyBtnStyle = (page: string) => ({
    display: 'block',
    width: '100%',
    textAlign: 'left' as const,
    padding: '12px 20px',
    fontSize: '12px',
    fontWeight: '600' as const,
    color: currentPage === page ? '#FF7900' : '#002B5B',
    background: currentPage === page ? '#fff5ee' : 'none',
    border: 'none',
    cursor: 'pointer',
    textTransform: 'uppercase' as const,
    letterSpacing: '1px',
  });

  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1000, backgroundColor: 'white', borderBottom: '1px solid #e2e8f0', fontFamily: 'sans-serif' }}>

      {!isMobile && (
        <div style={{ backgroundColor: '#002B5B', color: 'white', padding: '10px 24px' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
            <div style={{ display: 'flex', gap: '30px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={12} color="#FF7900" />
                +92 322 2783459
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={12} color="#FF7900" />
                INFO@TRANSWAYS.COM
              </span>
            </div>
            <div style={{ opacity: 0.8 }}>Logistics Excellence • Pakistan</div>
          </div>
        </div>
      )}

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', height: '80px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <img src="/logo.svg" alt="Logo" style={{ height: '65px', width: 'auto', cursor: 'pointer' }} onClick={() => handleNavigate('home')} />

        {!isMobile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button style={btnStyle('home')} onClick={() => handleNavigate('home')}>Home</button>
            <button style={btnStyle('about')} onClick={() => handleNavigate('about')}>About</button>
            <button style={btnStyle('services')} onClick={() => handleNavigate('services')}>Services</button>
            <button style={btnStyle('contact')} onClick={() => handleNavigate('contact')}>Contact</button>

            <div style={{ position: 'relative', cursor: 'pointer', padding: '10px 15px' }} onMouseEnter={() => setIsPolicyOpen(true)} onMouseLeave={() => setIsPolicyOpen(false)}>
              <span style={{ fontSize: '13px', fontWeight: 'bold', textTransform: 'uppercase', color: policyPages.includes(currentPage) ? '#FF7900' : '#002B5B', display: 'flex', alignItems: 'center', gap: '5px' }}>
                Policy <ChevronDown size={14} />
              </span>
              {isPolicyOpen && (
                <div style={{ position: 'absolute', top: '100%', right: 0, width: '220px', backgroundColor: 'white', boxShadow: '0 10px 30px rgba(0,0,0,0.15)', border: '1px solid #f1f5f9', borderTop: '3px solid #FF7900', padding: '8px 0', borderRadius: '0 0 8px 8px' }}>
                  <button style={policyBtnStyle('privacy')} onClick={() => handleNavigate('privacy')}>Privacy Policy</button>
                  <button style={policyBtnStyle('terms')} onClick={() => handleNavigate('terms')}>Terms of Service</button>
                </div>
              )}
            </div>

            <div style={{ position: 'relative', marginLeft: '12px' }}>
              <button onClick={() => setIsCtaOpen(!isCtaOpen)} style={{ backgroundColor: '#FF7900', color: 'white', border: 'none', padding: '12px 24px', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Consultation <ChevronDown size={14} />
              </button>
              {isCtaOpen && (
                <div style={{ position: 'absolute', top: '110%', right: 0, width: '200px', backgroundColor: 'white', boxShadow: '0 10px 30px rgba(0,0,0,0.15)', border: '1px solid #f1f5f9', borderTop: '3px solid #FF7900', borderRadius: '0 0 8px 8px', overflow: 'hidden' }}>
                  <button style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '14px 20px', fontSize: '13px', fontWeight: '700' as const, color: '#002B5B', background: 'none', border: 'none', borderBottom: '1px solid #f1f5f9', cursor: 'pointer', width: '100%', textAlign: 'left' as const }} onClick={handleWhatsApp}>
                    <span style={{ backgroundColor: '#25D366', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '11px' }}>WA</span>
                    WhatsApp
                  </button>
                  <button style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '14px 20px', fontSize: '13px', fontWeight: '700' as const, color: '#002B5B', background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' as const }} onClick={handleEmail}>
                    <span style={{ backgroundColor: '#FF7900', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '11px' }}>EM</span>
                    Email Us
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {isMobile && (
          <button onClick={() => setIsMobileOpen(!isMobileOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#002B5B' }}>
            {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        )}
      </div>

      {isMobile && isMobileOpen && (
        <div style={{ backgroundColor: 'white', borderTop: '2px solid #FF7900', padding: '20px 24px' }}>
          <button style={mobileBtnStyle('home')} onClick={() => handleNavigate('home')}>Home</button>
          <button style={mobileBtnStyle('about')} onClick={() => handleNavigate('about')}>About</button>
          <button style={mobileBtnStyle('services')} onClick={() => handleNavigate('services')}>Services</button>
          <button style={mobileBtnStyle('contact')} onClick={() => handleNavigate('contact')}>Contact</button>
          <button style={mobileBtnStyle('privacy')} onClick={() => handleNavigate('privacy')}>Privacy Policy</button>
          <button style={mobileBtnStyle('terms')} onClick={() => handleNavigate('terms')}>Terms of Service</button>
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button onClick={handleWhatsApp} style={{ flex: 1, backgroundColor: '#25D366', color: 'white', border: 'none', padding: '14px', fontSize: '13px', fontWeight: '900', textTransform: 'uppercase', borderRadius: '4px', cursor: 'pointer' }}>WhatsApp</button>
            <button onClick={handleEmail} style={{ flex: 1, backgroundColor: '#FF7900', color: 'white', border: 'none', padding: '14px', fontSize: '13px', fontWeight: '900', textTransform: 'uppercase', borderRadius: '4px', cursor: 'pointer' }}>Email Us</button>
          </div>
        </div>
      )}

    </nav>
  );
};

export default Navbar;