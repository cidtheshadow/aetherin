import React from 'react';

const ServiceCard = ({ icon, title, desc, delay, num }) => {
    return (
        <div className="service-card reveal" style={{ transitionDelay: `${delay}s` }}>
            <span className="service-num">0{num}</span>
            <div className="service-icon">{icon}</div>
            <h3 className="service-title">{title}</h3>
            <p className="service-desc">{desc}</p>
        </div>
    );
};

const Services = () => {
    return (
        <section id="services" className="services-section container">
            <div className="section-header reveal">
                <span className="eyebrow">The Instruments</span>
                <h2 className="section-title" style={{ fontSize: '2.2rem', marginBottom: '30px' }}>
                    Luxury In <br />Every <span>Pixel.</span>
                </h2>
            </div>
            
            <div className="services-grid">
                <ServiceCard 
                    num={1}
                    delay={0.1}
                    icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"></path><path d="m17 5-5-3-5 3"></path><path d="m17 19-5 3-5-3"></path><path d="M2 12h20"></path><path d="m5 7-3 5 3 5"></path><path d="m19 7 3 5-3 5"></path></svg>}
                    title="Liquid Branding"
                    desc="Defining the timeless architectural core of your visual identity across all touchpoints."
                />
                <ServiceCard 
                    num={2}
                    delay={0.2}
                    icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="2" ry="2"></rect><circle cx="12" cy="12" r="3"></circle><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.51"></line></svg>}
                    title="Content Production"
                    desc="Cinematic, high-fidelity storytelling that turns passive viewers into passionate disciples."
                />
                <ServiceCard 
                    num={3}
                    delay={0.3}
                    icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="m16.24 7.76-1.42 1.42"></path><path d="m20.48 3.52-1.42 1.42"></path><circle cx="12" cy="12" r="10"></circle><path d="m12 12 4 4"></path></svg>}
                    title="Impact Strategy"
                    desc="Data-driven algorithmic dominance built on deep market psychology and creative intuition."
                />
                <ServiceCard 
                    num={4}
                    delay={0.4}
                    icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8"></path><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>}
                    title="Exclusive Access"
                    desc="Curated growth and community management for brands that target the absolute top tier."
                />
            </div>
            
            <style jsx="true">{`
              .service-num { position: absolute; top: 40px; right: 40px; font-family: var(--font-sub); font-size: 0.8rem; font-weight: 800; color: var(--text-dim); letter-spacing: 0.2em; }
              .section-title span { color: var(--accent-orange); font-style: italic; }
            `}</style>
        </section>
    );
};

export default Services;
