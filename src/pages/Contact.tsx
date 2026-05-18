import React, { useState } from 'react';

interface ContactProps {
  onNavigate: (page: string) => void;
}

export default function Contact({ onNavigate }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
    }
  };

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
          Get In Touch
        </p>
        <h1 style={{ fontSize: '52px', fontWeight: '900', lineHeight: '1.2', marginBottom: '24px' }}>
          Let's Move Your<br />
          <span style={{ color: '#FF7900' }}>Cargo Forward</span>
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '18px', maxWidth: '650px', margin: '0 auto', lineHeight: '1.8' }}>
          Our logistics experts are ready to craft a customized supply chain
          solution for your business. Reach out today.
        </p>
      </section>

      {/* ── CONTACT INFO + FORM ── */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '100px 20px', display: 'flex', flexWrap: 'wrap', gap: '60px' }}>

        {/* LEFT — CONTACT INFO */}
        <div style={{ flex: '1', minWidth: '280px' }}>
          <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '5px', marginBottom: '16px', textTransform: 'uppercase' }}>
            Contact Information
          </p>
          <h2 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '16px', lineHeight: '1.3' }}>
            We're Here to<br />
            <span style={{ color: '#FF7900' }}>Help You</span>
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: '1.9', marginBottom: '40px' }}>
            Whether you need maritime coordination, customs clearance,
            or a full supply chain solution — our team is ready.
          </p>

          {/* INFO CARDS */}
          {[
            {
              icon: '📍',
              title: 'Head Office',
              line1: 'Suite# 426-428, 4th Floor',
              line2: 'Kejkashan Mall, Main Tariq Road',
              line3: 'Karachi, Pakistan'
            },
            {
              icon: '📞',
              title: 'Phone',
              line1: '+92 322 2783459',
              line2: '',
              line3: ''
            },
            {
              icon: '✉️',
              title: 'Email',
              line1: 'info@transways-scm.com',
              line2: '',
              line3: ''
            },
            {
              icon: '🌐',
              title: 'Website',
              line1: 'www.transways-scm.com',
              line2: '',
              line3: ''
            },
          ].map(info => (
            <div key={info.title} style={{
              display: 'flex', gap: '16px', marginBottom: '28px',
              background: '#0d1f3c',
              border: '1px solid #1e3a5f',
              borderLeft: '4px solid #FF7900',
              borderRadius: '10px',
              padding: '20px'
            }}>
              <div style={{ fontSize: '24px', marginTop: '2px' }}>{info.icon}</div>
              <div>
                <div style={{ color: '#FF7900', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '6px' }}>{info.title}</div>
                <div style={{ color: 'white', fontSize: '14px', fontWeight: '600' }}>{info.line1}</div>
                {info.line2 && <div style={{ color: '#94a3b8', fontSize: '13px' }}>{info.line2}</div>}
                {info.line3 && <div style={{ color: '#94a3b8', fontSize: '13px' }}>{info.line3}</div>}
              </div>
            </div>
          ))}

          {/* WORKING HOURS */}
          <div style={{
            background: '#0d1f3c',
            border: '1px solid #1e3a5f',
            borderRadius: '10px',
            padding: '24px',
            marginTop: '8px'
          }}>
            <p style={{ color: '#FF7900', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px' }}>
              🕐 Working Hours
            </p>
            {[
              { day: 'Monday — Friday', time: '9:00 AM — 6:00 PM' },
              { day: 'Saturday', time: '9:00 AM — 2:00 PM' },
              { day: 'Sunday', time: 'Closed' },
            ].map(h => (
              <div key={h.day} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: '#94a3b8', fontSize: '13px' }}>{h.day}</span>
                <span style={{ color: 'white', fontSize: '13px', fontWeight: '600' }}>{h.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — CONTACT FORM */}
        <div style={{ flex: '1.2', minWidth: '300px' }}>
          {submitted ? (
            <div style={{
              background: 'linear-gradient(135deg, #0d1f3c, #1a2f55)',
              border: '2px solid #FF7900',
              borderRadius: '16px',
              padding: '60px 40px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '64px', marginBottom: '24px' }}>✅</div>
              <h3 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '16px' }}>Message Sent!</h3>
              <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: '1.8', marginBottom: '32px' }}>
                Thank you for reaching out. Our logistics team will
                contact you within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                style={{
                  backgroundColor: '#FF7900', color: 'white', border: 'none',
                  padding: '14px 36px', borderRadius: '6px', fontWeight: '900',
                  fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase', cursor: 'pointer'
                }}>
                Send Another Message
              </button>
            </div>
          ) : (
            <div style={{
              background: 'linear-gradient(135deg, #0d1f3c, #1a2f55)',
              border: '1px solid #1e3a5f',
              borderRadius: '16px',
              padding: '48px 40px'
            }}>
              <p style={{ color: '#FF7900', fontSize: '12px', letterSpacing: '3px', marginBottom: '8px', textTransform: 'uppercase' }}>
                Free Consultation
              </p>
              <h3 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '32px' }}>
                Send Us a Message
              </h3>

              {/* ROW 1 */}
              <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
                <div style={{ flex: '1', minWidth: '200px' }}>
                  <label style={{ color: '#94a3b8', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Full Name *</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    style={{
                      width: '100%', padding: '14px 16px', backgroundColor: '#0a1628',
                      border: '1px solid #1e3a5f', borderRadius: '8px', color: 'white',
                      fontSize: '14px', outline: 'none', boxSizing: 'border-box'
                    }}
                  />
                </div>
                <div style={{ flex: '1', minWidth: '200px' }}>
                  <label style={{ color: '#94a3b8', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Email Address *</label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    style={{
                      width: '100%', padding: '14px 16px', backgroundColor: '#0a1628',
                      border: '1px solid #1e3a5f', borderRadius: '8px', color: 'white',
                      fontSize: '14px', outline: 'none', boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              {/* ROW 2 */}
              <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
                <div style={{ flex: '1', minWidth: '200px' }}>
                  <label style={{ color: '#94a3b8', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Phone Number</label>
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+92 xxx xxxxxxx"
                    style={{
                      width: '100%', padding: '14px 16px', backgroundColor: '#0a1628',
                      border: '1px solid #1e3a5f', borderRadius: '8px', color: 'white',
                      fontSize: '14px', outline: 'none', boxSizing: 'border-box'
                    }}
                  />
                </div>
                <div style={{ flex: '1', minWidth: '200px' }}>
                  <label style={{ color: '#94a3b8', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Company Name</label>
                  <input
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company"
                    style={{
                      width: '100%', padding: '14px 16px', backgroundColor: '#0a1628',
                      border: '1px solid #1e3a5f', borderRadius: '8px', color: 'white',
                      fontSize: '14px', outline: 'none', boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              {/* SERVICE SELECT */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{ color: '#94a3b8', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Service Required</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  style={{
                    width: '100%', padding: '14px 16px', backgroundColor: '#0a1628',
                    border: '1px solid #1e3a5f', borderRadius: '8px', color: 'white',
                    fontSize: '14px', outline: 'none', boxSizing: 'border-box'
                  }}
                >
                  <option value="">Select a service...</option>
                  <option value="maritime">Maritime & Vessel Coordination</option>
                  <option value="customs">Customs Clearance</option>
                  <option value="industrial">Industrial Logistics</option>
                  <option value="tracking">Digital Supply Chain & Tracking</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* MESSAGE */}
              <div style={{ marginBottom: '28px' }}>
                <label style={{ color: '#94a3b8', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your cargo and logistics requirements..."
                  rows={5}
                  style={{
                    width: '100%', padding: '14px 16px', backgroundColor: '#0a1628',
                    border: '1px solid #1e3a5f', borderRadius: '8px', color: 'white',
                    fontSize: '14px', outline: 'none', resize: 'vertical', boxSizing: 'border-box'
                  }}
                />
              </div>

              {/* SUBMIT */}
              <button
                onClick={handleSubmit}
                style={{
                  width: '100%', backgroundColor: '#FF7900', color: 'white',
                  border: 'none', padding: '16px', borderRadius: '8px',
                  fontWeight: '900', fontSize: '14px', letterSpacing: '2px',
                  textTransform: 'uppercase', cursor: 'pointer'
                }}>
                Send Message →
              </button>

              <p style={{ color: '#94a3b8', fontSize: '12px', textAlign: 'center', marginTop: '16px' }}>
                * We respond within 24 hours on business days
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── CTA BOTTOM ── */}
      <section style={{
        background: 'linear-gradient(135deg, #FF7900, #e06500)',
        padding: '80px 20px',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '36px', fontWeight: '900', marginBottom: '16px', color: 'white' }}>
          Explore Our Services
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '16px', maxWidth: '500px', margin: '0 auto 36px', lineHeight: '1.8' }}>
          See how Transways can handle every step of your supply chain.
        </p>
        <button
          onClick={() => onNavigate('services')}
          style={{
            backgroundColor: 'white', color: '#FF7900', border: 'none',
            padding: '16px 40px', borderRadius: '6px', fontWeight: '900',
            fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase', cursor: 'pointer'
          }}>
          View All Services →
        </button>
      </section>

    </div>
  );
}