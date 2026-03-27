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
                    name="Tanush Singla"
                    role="Overall Lead"
                    img="assets/team/tanush_singla.png"
                    delay={0.1}
                />
                <TeamMember 
                    name="Md. Sayim"
                    role="Creative Lead"
                    img="assets/team/sayim_md.png"
                    delay={0.2}
                />
                <TeamMember 
                    name="Namit Mehta"
                    role="PR Lead"
                    img="assets/team/namit_mehta.jpeg"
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
