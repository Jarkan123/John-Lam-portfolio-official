import React, { useEffect, useRef } from 'react';
import Icon from './Icon';
import { useProjects } from '../hooks/useProjects';
import { UI, useLang } from '../i18n';

interface PortfolioTeaserProps {
    onOpen: () => void;
}

/**
 * Home-page banner for the Portfolio page: rows of project images drift behind
 * the title (and shift with the page scroll). The whole banner links to /portfolio.
 */
const PortfolioTeaser: React.FC<PortfolioTeaserProps> = ({ onOpen }) => {
    const { projects } = useProjects();
    const { tr } = useLang();
    const sectionRef = useRef<HTMLElement>(null);
    const layerRef = useRef<HTMLDivElement>(null);

    const covers = Object.values(projects).map(p => ({ src: p.coverImg, alt: tr(p.title), top: p.coverPosition === 'top' }));
    // Each row shows the projects in a different order so the rows don't line up.
    const rows = [covers, [...covers.slice(2), ...covers.slice(0, 2)], [...covers.slice(4), ...covers.slice(0, 4)]];

    useEffect(() => {
        const onScroll = () => {
            const section = sectionRef.current;
            const layer = layerRef.current;
            if (!section || !layer) return;
            const rect = section.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) return;
            const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height); // 0 → 1 while on screen
            layer.style.transform = `rotate(-8deg) scale(1.25) translate3d(${(progress - 0.5) * -120}px, ${(progress - 0.5) * -80}px, 0)`;
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <section
            id="portfolio"
            ref={sectionRef}
            onClick={onOpen}
            className="group relative h-[80vh] md:h-[95vh] min-h-[560px] overflow-hidden bg-black cursor-pointer"
        >
            {/* Moving picture wall */}
            <div ref={layerRef} aria-hidden="true" className="absolute inset-[-10%] flex flex-col justify-center gap-4 md:gap-6 will-change-transform" style={{ transform: 'rotate(-8deg) scale(1.25)' }}>
                {rows.map((row, r) => (
                    <div key={r} className={`${r % 2 ? 'animate-marquee-reverse' : 'animate-marquee animate-marquee-slow'} w-max gap-4 md:gap-6`}>
                        {[...row, ...row, ...row, ...row].map((cover, i) => (
                            <div key={i} className="flex-shrink-0 w-[260px] md:w-[420px] aspect-[4/3] rounded-2xl overflow-hidden mr-4 md:mr-6">
                                <img src={cover.src} alt="" loading="lazy" className={`w-full h-full object-cover ${cover.top ? 'object-top' : 'object-center'}`} />
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            {/* Shade so the text reads on any image */}
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors duration-700"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70"></div>

            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 text-white">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-80 mb-6">{tr(UI.portfolio.eyebrow)}</span>
                <h2 className="font-display text-5xl md:text-8xl lg:text-9xl uppercase tracking-tighter leading-[0.9]">
                    {tr(UI.portfolio.title1)} <br />
                    <span className="text-white/50">{tr(UI.portfolio.title2)}</span>
                </h2>
                <a
                    href="/portfolio"
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); onOpen(); }}
                    className="mt-10 md:mt-14 inline-flex items-center gap-4 py-4 md:py-5 px-8 md:px-10 rounded-full bg-white text-black text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold shadow-2xl transition-transform duration-500 group-hover:scale-105"
                >
                    {tr(UI.portfolio.viewAll)}
                    <Icon name="arrow-up-right" className="w-4 h-4 md:w-5 md:h-5" />
                </a>
            </div>
        </section>
    );
};

export default PortfolioTeaser;
