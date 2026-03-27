import React from 'react';
import { motion } from 'framer-motion';

const ProjectItem = ({ title, category, img, wide, delay }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay }}
            className={`portfolio-item ${wide ? 'wide' : ''}`}
        >
            <img src={img} alt={title} />
            <div className="portfolio-overlay">
                <span className="eyebrow-accent">{category}</span>
                <h3 className="project-title">{title}</h3>
                <div className="portfolio-view">EXPLORE <span>&rarr;</span></div>
            </div>
        </motion.div>
    );
};

const Portfolio = () => {
    return (
        <section id="portfolio" className="portfolio-section">
            <div className="container">
                <div className="section-header center-text" style={{ marginBottom: '60px' }}>
                    <span className="eyebrow-accent">THE ARSENAL</span>
                    <h2 className="hero-title-main" style={{ fontSize: '3rem', textTransform: 'uppercase' }}>
                        SELECTED <span className="outline-text">ARTIFACTS.</span>
                    </h2>
                </div>
                
                <div className="portfolio-grid">
                    <ProjectItem 
                        title="Obsidian Fluid"
                        category="Brand System"
                        img="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop"
                        delay={0.1}
                    />
                    <ProjectItem 
                        title="Vanguard Identity"
                        category="Visual Strategy"
                        img="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=2070&auto=format&fit=crop"
                        delay={0.2}
                    />
                    <ProjectItem 
                        title="Elysian Motion"
                        category="Cinematics"
                        img="https://images.unsplash.com/photo-1633167606207-d840b5070fc2?q=80&w=1974&auto=format&fit=crop"
                        delay={0.3}
                    />
                    <ProjectItem 
                        title="Monolith Digital"
                        category="Laboratory"
                        img="https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2070&auto=format&fit=crop"
                        delay={0.4}
                    />
                    <ProjectItem 
                        title="Aura Scaling"
                        category="Growth"
                        img="https://images.unsplash.com/photo-1620121692029-d088224efc74?q=80&w=1932&auto=format&fit=crop"
                        delay={0.5}
                    />
                     <ProjectItem 
                        title="Deep Flow"
                        category="UI/UX"
                        img="https://images.unsplash.com/photo-1604076913837-52ab5629fba9?q=80&w=1974&auto=format&fit=crop"
                        delay={0.6}
                    />
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
