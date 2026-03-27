import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="hero-section hero-staggered">
            <div className="container hero-stagger-layout">
                {/* Top Left: The Command */}
                {/* Central Multi-layered Title */}
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="hero-stagger-center"
                >
                    <span className="eyebrow-accent">[ ARCHIVE v2.4 ]</span>
                    <h1 className="hero-title-main">
                        EMPOWER <br /> 
                        <span className="outline-text">VISION.</span>
                    </h1>
                    <p className="hero-serif-quote">
                        "The future isn't designed; it's orchestrated through technical precision and aesthetic soul."
                    </p>
                </motion.div>

                {/* The Brand Ticker (Horizontal Scroll) */}
                <div className="hero-brand-ticker">
                    <div className="ticker-track">
                        <span>OBSIDIAN</span> / <span>ECLIPSE</span> / <span>VANGUARD</span> / <span>MONOLITH</span> / <span>ELYSIAN</span> / <span>OBSIDIAN</span> / <span>ECLIPSE</span>
                    </div>
                </div>

                {/* Action Column */}
                <div className="hero-action-col">
                    <button className="btn-minimal">START PROJECT</button>
                    <div className="scroll-hint-small">SCROLL TO DISCOVER</div>
                </div>
            </div>
            
            <div className="hero-cinematic-glow"></div>
        </section>
    );
};

export default Hero;
