import React from 'react';
import { Ship, Truck, FileCheck, Globe, Clock } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Maritime Coordination",
      desc: "Specialized handling at KPT, Port Qasim, and Gwadar with real-time tracking.",
      icon: <Ship size={32} color="#FF7900" />,
      gridSpan: "span 2"
    },
    {
      title: "Regulatory Compliance",
      desc: "Navigating complex customs and legal frameworks with 100% accuracy.",
      icon: <FileCheck size={32} color="#FF7900" />,
      gridSpan: "span 1"
    },
    {
      title: "Industrial Logistics",
      desc: "Heavy-lift solutions for the textile and cement sectors.",
      icon: <Truck size={32} color="#FF7900" />,
      gridSpan: "span 1"
    },
    {
      title: "Global Intelligence",
      desc: "End-to-end visibility and data-driven supply chain strategy.",
      icon: <Globe size={32} color="#FF7900" />,
      gridSpan: "span 2"
    }
  ];

  return (
    <section id="services" style={{ padding: '100px 24px', backgroundColor: '#F8FAFC' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        
        <div style={{ marginBottom: '60px' }}>
          <h2 style={{ fontSize: '12px', fontWeight: '900', color: '#FF7900', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '16px' }}>
            What We Do
          </h2>
          <h3 style={{ fontSize: '42px', fontWeight: '900', color: '#002B5B', maxWidth: '600px', lineHeight: '1.2' }}>
            Solving Logistical Complexities with Precision
          </h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {services.map((service, index) => (
            <div key={index} style={{ 
              gridColumn: service.gridSpan,
              backgroundColor: 'white', 
              padding: '40px', 
              border: '1px solid #E2E8F0',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '280px'
            }}>
              <div>
                <div style={{ marginBottom: '24px' }}>{service.icon}</div>
                <h4 style={{ fontSize: '22px', fontWeight: '800', color: '#002B5B', marginBottom: '16px' }}>
                  {service.title}
                </h4>
                <p style={{ color: '#64748B', lineHeight: '1.6', fontSize: '15px' }}>
                  {service.desc}
                </p>
              </div>
              <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: 'bold', color: '#FF7900', textTransform: 'uppercase' }}>
                Learn More <Clock size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;