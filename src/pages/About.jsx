import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="about-page staggered-entry">
            <section className="about-hero container">
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.2 }}
                    className="about-title-stack"
                >
                    <span className="eyebrow-accent">[ THE GENESIS ]</span>
                    <h1 className="hero-title-main">DIGITAL <br /> <span className="outline-text">SOUL.</span></h1>
                </motion.div>

                <div className="about-manifesto">
                    <p className="hero-serif-quote" style={{ fontSize: '2rem', maxWidth: '800px', margin: '6rem 0' }}>
                        "Aetherin is a sanctuary for the obsessed. We don't just build websites; 
                        we architect digital legacies where technical precision meets aesthetic spirit."
                    </p>
                </div>
            </section>
            
            <section className="about-pillars container">
                <div className="pillars-grid">
                    <div className="pillar-item clickable">
                        <span className="eyebrow-accent">01. PRECISION</span>
                        <h3>Our laboratory approach ensures that every pixel is a deliberate strategy.</h3>
                    </div>
                    <div className="pillar-item clickable">
                        <span className="eyebrow-accent">02. PERFORMANCE</span>
                        <h3>Engineered for the absolute elite, prioritizing speed without compromising soul.</h3>
                    </div>
                </div>
            </section>
            
            <style jsx="true">{`
                .about-page { background: #000; padding-top: 200px; padding-bottom: 200px; }
                .pillars-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; margin-top: 10rem; }
                .pillar-item h3 { font-family: var(--font-display); font-size: 2.2rem; font-weight: 300; line-height: 1.3; margin-top: 2rem; color: #FFF; }
                .staggered-entry .eyebrow-accent { color: var(--accent-blue); }
            `}</style>
        </div>
    );
};

export default About;
