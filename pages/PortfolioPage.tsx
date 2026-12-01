import React from 'react';
import Portfolio from '../components/Portfolio';
import Contact from '../components/Contact';
import type { ProjectKey } from '../types';

interface PortfolioPageProps {
    onOpenProject: (key: ProjectKey) => void;
    onOpenDiscoveryModal: () => void;
}

/** Shareable page: johnlam.../portfolio (add ?lang=en for English). */
const PortfolioPage: React.FC<PortfolioPageProps> = ({ onOpenProject, onOpenDiscoveryModal }) => (
    <main className="w-full max-w-[1920px] mx-auto border-x border-black/5 dark:border-white/5 bg-white dark:bg-dark-900 transition-colors duration-500 pt-16 md:pt-20">
        <Portfolio onOpenProject={onOpenProject} asPage />
        <Contact onOpenDiscoveryModal={onOpenDiscoveryModal} />
    </main>
);

export default PortfolioPage;
