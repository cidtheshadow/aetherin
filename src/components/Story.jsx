import React from 'react';

const Story = () => {
    return (
        <section id="story" className="story-v2 container">
            <div className="story-background">
                 <img src="assets/story_lab.png" alt="Aetherin Laboratory" className="story-bg-img" />
                 <div className="story-overlay-gradient"></div>
            </div>
            
            <div className="story-content-v2">
                <div className="story-meta-col reveal">
                    <span className="technical-log">[ MANIFESTO v.02 ]</span>
                    <div className="story-stats-v2">
                         <div className="stat-box">
                             <div className="stat-line"></div>
                             <span className="stat-val">250+</span>
                             <span className="stat-tag">GLOBAL PARTNERS</span>
                         </div>
                         <div className="stat-box">
                             <div className="stat-line"></div>
                             <span className="stat-val">12+</span>
                             <span className="stat-tag">YEARS OF SOUL</span>
                         </div>
                    </div>
                </div>

                <div className="story-main-col">
                    <h2 className="story-title-v2 reveal">
                         THE ARCHITECT'S <br /> <span>OBSESSION.</span>
                    </h2>
                    
                    <div className="story-paragraphs reveal">
                        <p className="manifesto-lead">
                            Aetherin is not just an agency. It is a sanctuary for elite brands 
                            demanding more than just growth. 
                        </p>
                        <p className="manifesto-body">
                            We blend the technical precision of a digital laboratory with the 
                            aesthetic soul of a high-fashion atelier. Luxury is not about 
                            what's added, but nothing being left to chance.
                        </p>
                        <p className="manifesto-body">
                            Every pixel is a deliberate step toward market dominance. We 
                            don't follow trends; we architect legacies.
                        </p>
                    </div>
                </div>
            </div>
            
            <div className="story-technical-frame"></div>
        </section>
    );
};

export default Story;
