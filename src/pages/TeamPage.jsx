import React from 'react';
import Team from '../components/Team';

const TeamPage = () => {
    return (
        <div className="team-page" style={{ paddingTop: '200px' }}>
            <Team />
            
            <section className="container" style={{ padding: '100px 0 200px', textAlign: 'center' }}>
                <div className="reveal">
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', marginBottom: '40px' }}>Join the <span>Maestros.</span></h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 60px' }}>
                        We are always seeking obsessive talent to expand our creative 
                        frontier. If you think your work can command the attention of the 
                        world's premier brands, let's talk.
                    </p>
                    <a href="mailto:aetherin.tass@gmail.com" className="btn btn-outline" style={{ padding: '24px 64px' }}>Submit Your Arsenal</a>
                </div>
            </section>
            
            <style jsx="true">{`
                h2 span { color: var(--accent-orange); font-style: italic; }
            `}</style>
        </div>
    );
};

export default TeamPage;
