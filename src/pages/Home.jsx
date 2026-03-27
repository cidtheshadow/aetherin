import React from 'react';
import Hero from '../components/Hero';
import Story from '../components/Story';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';

const Home = () => {
    return (
        <div className="home-page">
            <Hero />
            {/* Brands are now in the Hero ticker for a more established vibe */}
            <Story />
            <Services />
            <Portfolio />
        </div>
    );
};

export default Home;
