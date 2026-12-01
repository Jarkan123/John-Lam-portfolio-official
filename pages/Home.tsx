import React from 'react';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Work from '../components/Work';
import Portfolio from '../components/Portfolio';
import Brands from '../components/Brands';
import Testimonials from '../components/Testimonials';
import Services from '../components/Services';
import Belief from '../components/Belief';
import Contact from '../components/Contact';
import type { ProjectKey } from '../types';

interface HomeProps {
    onOpenProject: (key: ProjectKey) => void;
    isLoading: boolean;
    onOpenDiscoveryModal: () => void;
}

const Home: React.FC<HomeProps> = ({ onOpenProject, isLoading, onOpenDiscoveryModal }) => {
    return (
        <main className="w-full max-w-[1920px] mx-auto border-x border-black/5 dark:border-white/5 bg-white dark:bg-dark-900 transition-colors duration-500">
            <Hero isLoading={isLoading} />
            <Marquee />
            <Work onOpenProject={onOpenProject} />
            <Portfolio onOpenProject={onOpenProject} />
            <Brands />
            <Testimonials />
            <Services onOpenDiscoveryModal={onOpenDiscoveryModal} />
            <Belief />
            <Contact onOpenDiscoveryModal={onOpenDiscoveryModal} />
        </main>
    );
};

export default Home;
