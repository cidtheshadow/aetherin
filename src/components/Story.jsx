import React from 'react';

const Story = () => {
    return (
        <section id="story" className="story-section container">
            <div className="story-grid">
                <div className="story-image-container reveal">
                    <div className="image-stack">
                        <img 
                            src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop" 
                            alt="The Studio" 
                            className="main-image"
                        />
                        <div className="accent-box"></div>
                    </div>
                </div>
                
                <div className="story-content">
                    <span className="eyebrow reveal">The Architect's Vision</span>
                    <h2 className="story-title reveal reveal-delay-1">
                        Defying the <br /> <span>Ordinary.</span>
                    </h2>
                    <p className="story-text reveal reveal-delay-2">
                        Aetherin is a sanctuary for elite brands seeking more than just growth. 
                        We blend the technical precision of a digital laboratory with the 
                        aesthetic soul of a high-fashion atelier.
                    </p>
                    <p className="story-text reveal reveal-delay-3">
                        Our philosophy is simple: Luxury is not about what's added, but 
                        nothing being left to chance. Every frame, every pixel, every 
                        strategy is a deliberate step toward market dominance.
                    </p>
                    
                    <div className="story-stats">
                        <div className="stat-item reveal">
                            <span className="stat-num">250+</span>
                            <span className="stat-label">Global Clients</span>
                        </div>
                        <div className="stat-item reveal reveal-delay-1">
                            <span className="stat-num">12+</span>
                            <span className="stat-label">Years Excellence</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Story;
