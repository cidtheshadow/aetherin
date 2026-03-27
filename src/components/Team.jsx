import React from 'react';

const TeamMember = ({ name, role, img, delay }) => {
    return (
        <div className="team-card reveal" style={{ transitionDelay: `${delay}s` }}>
            <div className="team-img-wrapper">
                <img src={img} alt={name} className="team-img" />
                <div className="team-overlay">
                    <div className="team-socials">
                        <span>INSTAGRAM</span>
                        <span>/</span>
                        <span>LINKEDIN</span>
                    </div>
                </div>
            </div>
            <div className="team-info">
                <h4 className="team-name">{name}</h4>
                <p className="team-role">{role}</p>
            </div>
        </div>
    );
};

const Team = () => {
    return (
        <section id="team" className="team-section container">
            <div className="section-header reveal">
                <span className="eyebrow">The Maestros</span>
                <h2 className="section-title">The Architects of <br /><span>Every Legacy.</span></h2>
            </div>
            
            <div className="team-grid">
                <TeamMember 
                    name="Tass"
                    role="Creative Director"
                    img="assets/team_director.png"
                    delay={0.1}
                />
                <TeamMember 
                    name="Elysia"
                    role="Lead Motion Designer"
                    img="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop"
                    delay={0.2}
                />
                <TeamMember 
                    name="Vance"
                    role="Brand Strategist"
                    img="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop"
                    delay={0.3}
                />
            </div>
            
            <div className="team-philosophy reveal">
                <p>
                    "We don't just assign tasks; we orchestrate talent. Each project is a 
                    symphony, and each maestro plays their part with obsessive precision."
                </p>
            </div>
        </section>
    );
};

export default Team;
