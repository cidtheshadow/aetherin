import React from 'react';

const Contact = () => {
    return (
        <div className="contact-page" style={{ paddingTop: '200px', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
            <div className="container">
                <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '150px' }}>
                    <div className="reveal">
                        <span className="eyebrow" style={{ color: 'var(--accent-orange)' }}>The Invitation</span>
                        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 7vw, 6rem)', lineHeight: 1, margin: '20px 0 40px' }}>
                            Ready to build your <span>Legacy?</span>
                        </h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.4rem', maxWidth: '600px', marginBottom: '80px' }}>
                            We are currently accepting a limited number of high-stakes partnerships. 
                            Let's architect the future of your digital presence.
                        </p>
                        
                        <div className="contact-channels" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                            <div className="channel-item">
                                <span style={{ fontFamily: 'var(--font-sub)', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.3em' }}>General Inquiry</span>
                                <a href="mailto:aetherin.tass@gmail.com" style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--text-primary)', textDecoration: 'none', transition: '0.4s' }}>aetherin.tass@gmail.com</a>
                            </div>
                            <div className="channel-item">
                                <span style={{ fontFamily: 'var(--font-sub)', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.3em' }}>Digital Archive</span>
                                <a href="https://www.instagram.com/aetherin.tass/" style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--text-primary)', textDecoration: 'none', transition: '0.4s' }}>@aetherin.tass</a>
                            </div>
                        </div>
                    </div>
                    
                    <div className="reveal reveal-delay-2" style={{ borderLeft: '1px solid rgba(255, 255, 255, 0.05)', paddingLeft: '80px' }}>
                        <h3 style={{ fontFamily: 'var(--font-sub)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: '60px' }}>The Process</h3>
                        <div className="process-list" style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
                            <div className="process-item">
                                <span style={{ color: 'var(--accent-orange)', fontFamily: 'var(--font-sub)', fontWeight: 800 }}>01. Discovery</span>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '10px' }}>A deep dive into your brand's soul and existing digital presence.</p>
                            </div>
                            <div className="process-item">
                                <span style={{ color: 'var(--accent-orange)', fontFamily: 'var(--font-sub)', fontWeight: 800 }}>02. Architecting</span>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '10px' }}>Defining the visual and strategic blueprint for your growth.</p>
                            </div>
                            <div className="process-item">
                                <span style={{ color: 'var(--accent-orange)', fontFamily: 'var(--font-sub)', fontWeight: 800 }}>03. Execution</span>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '10px' }}>The precise orchestration of talent and digital mastery.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <style jsx="true">{`
                h1 span { color: var(--accent-orange); font-style: italic; }
                .channel-item a:hover { color: var(--accent-orange) !important; padding-left: 20px; }
            `}</style>
        </div>
    );
};

export default Contact;
