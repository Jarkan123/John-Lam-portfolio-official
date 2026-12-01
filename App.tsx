import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import NoiseOverlay from './components/NoiseOverlay';
import ProjectOverlay from './components/ProjectOverlay';
import Toast from './components/Toast';
import Intro from './components/Intro';
import Home from './pages/Home';
import PortfolioPage from './pages/PortfolioPage';
import DiscoveryCallModal from './components/DiscoveryCallModal';
import Lightbox from './components/Lightbox';
import { UI, useLang } from './i18n';

import type { ProjectKey, LightboxImage } from './types';
import { useProjects } from './hooks/useProjects';

// Declare lucide on the window object
declare global {
    interface Window {
        lucide: any;
        Cal: any;
    }
}

/** /portfolio, /du-an and the old /archive all open the Portfolio page. */
const normalizePath = (pathname: string) => {
    const p = pathname.replace(/\/+$/, '').toLowerCase();
    return ['/portfolio', '/du-an', '/archive'].includes(p) ? '/portfolio' : '/';
};

const App: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    const [activeProject, setActiveProject] = useState<ProjectKey | null>(null);
    const [toastMessage, setToastMessage] = useState('');
    const [isDiscoveryModalOpen, setIsDiscoveryModalOpen] = useState(false);
    const [lightboxState, setLightboxState] = useState<{ images: LightboxImage[], index: number } | null>(null);

    const { projects } = useProjects();
    const { tr } = useLang();
    const [path, setPath] = useState(() => normalizePath(window.location.pathname));

    useEffect(() => {
        const onPop = () => setPath(normalizePath(window.location.pathname));
        window.addEventListener('popstate', onPop);
        return () => window.removeEventListener('popstate', onPop);
    }, []);

    useEffect(() => {
        document.title = path === '/portfolio' ? tr(UI.portfolio.pageTitle) : 'John Lam | Digital Growth Marketing';
    }, [path, tr]);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 2800);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const storedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
        setTheme(storedTheme ?? 'light');
    }, []);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        window.lucide?.createIcons({ attrs: { 'stroke-width': 1.5 } });
        window.Cal?.("init", {origin:"https://cal.com"});
    });

    useEffect(() => {
        if (activeProject || isDiscoveryModalOpen || lightboxState) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }, [activeProject, isDiscoveryModalOpen, lightboxState]);

    const toggleTheme = useCallback(() => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    }, []);

    const showToast = useCallback((message: string) => {
        setToastMessage(message);
        setTimeout(() => setToastMessage(''), 3000);
    }, []);

    const openProject = useCallback((key: ProjectKey) => {
        showToast(tr(UI.project.loading));
        setActiveProject(key);
    }, [showToast, tr]);

    const closeProject = useCallback(() => {
        setActiveProject(null);
    }, []);

    const openDiscoveryModal = useCallback(() => setIsDiscoveryModalOpen(true), []);
    const closeDiscoveryModal = useCallback(() => setIsDiscoveryModalOpen(false), []);

    const openLightbox = useCallback((images: LightboxImage[], index: number) => {
        setLightboxState({ images, index });
    }, []);
    const closeLightbox = useCallback(() => setLightboxState(null), []);

    const scrollToSection = useCallback((sectionId: string) => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, []);

    /** Go to a page (keeps ?lang=), then optionally scroll to a section on it. */
    const navigate = useCallback((to: string, sectionId?: string) => {
        const target = normalizePath(to);
        if (target !== normalizePath(window.location.pathname)) {
            window.history.pushState({}, '', target + window.location.search);
            setPath(target);
            setActiveProject(null);
            if (sectionId) {
                setTimeout(() => scrollToSection(sectionId), 80);
            } else {
                window.scrollTo({ top: 0 });
            }
        } else if (sectionId) {
            scrollToSection(sectionId);
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [scrollToSection]);

    return (
        <>
            <Intro isLoading={isLoading} />
            <div className={`bg-white dark:bg-dark-900 text-black dark:text-light-100 transition-opacity duration-1000 w-full selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
                <NoiseOverlay />
                <Toast message={toastMessage} />
                <Header onToggleTheme={toggleTheme} theme={theme} onNavigate={navigate} />
                <ProjectOverlay project={activeProject ? projects[activeProject] : null} onClose={closeProject} onOpenLightbox={openLightbox} />
                <DiscoveryCallModal isOpen={isDiscoveryModalOpen} onClose={closeDiscoveryModal} />

                {path === '/portfolio' ? (
                    <PortfolioPage onOpenProject={openProject} onOpenDiscoveryModal={openDiscoveryModal} />
                ) : (
                    <Home isLoading={isLoading} onOpenDiscoveryModal={openDiscoveryModal} onNavigate={navigate} />
                )}

                <Footer />
            </div>

            {lightboxState && (
                <Lightbox
                    images={lightboxState.images}
                    startIndex={lightboxState.index}
                    onClose={closeLightbox}
                />
            )}
        </>
    );
};

export default App;
