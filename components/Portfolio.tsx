import React, { useEffect, useMemo, useState } from 'react';
import Icon from './Icon';
import { useProjects } from '../hooks/useProjects';
import { UI, useLang } from '../i18n';
import type { PortfolioFilter, Project, ProjectKey } from '../types';

interface PortfolioProps {
    onOpenProject: (key: ProjectKey) => void;
}

type FilterKey = 'all' | PortfolioFilter;
const FILTER_ORDER: PortfolioFilter[] = ['ads', 'auto', 'video', 'web'];

const PortfolioCard: React.FC<{ project: Project; index: number; onOpen: () => void }> = ({ project, index, onOpen }) => {
    const { tr } = useLang();
    return (
        <button
            onClick={onOpen}
            className="group text-left flex flex-col bg-light-100 dark:bg-dark-800 border border-black/5 dark:border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:border-black/15 dark:hover:border-white/15 animate-fade-in-up focus:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white"
            style={{ animationDelay: `${index * 70}ms` }}
        >
            <div className="relative aspect-[4/3] overflow-hidden bg-black">
                <img
                    src={project.coverImg}
                    alt={tr(project.title)}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-custom group-hover:scale-105"
                />
                {project.video && (
                    <span className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-[9px] uppercase tracking-[0.2em] font-bold">
                        <Icon name="play" className="w-3 h-3" />
                        {tr(UI.portfolio.video)}
                    </span>
                )}
            </div>

            <div className="flex flex-col flex-1 p-6 md:p-8 gap-4">
                <div className="flex items-start justify-between gap-4 text-[10px] uppercase tracking-[0.25em] font-bold opacity-50">
                    <span>{tr(project.cat)}</span>
                    <span className="flex-shrink-0">{project.year}</span>
                </div>

                <div className="flex items-baseline gap-3 flex-wrap">
                    <span className="font-display text-5xl md:text-6xl tracking-tighter leading-none">{project.headline.num}</span>
                    <span className="text-sm opacity-60">{tr(project.headline.unit)}</span>
                </div>

                <h3 className="font-display text-xl md:text-2xl tracking-tight leading-snug">{tr(project.title)}</h3>

                <div className="mt-auto pt-6 border-t border-black/5 dark:border-white/5 flex items-center justify-between gap-4">
                    <span className="text-xs opacity-60 truncate">{tr(project.client)}</span>
                    <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-bold whitespace-nowrap">
                        {tr(UI.portfolio.view)}
                        <Icon name="arrow-up-right" className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                </div>
            </div>
        </button>
    );
};

const Portfolio: React.FC<PortfolioProps> = ({ onOpenProject }) => {
    const { projects } = useProjects();
    const { tr } = useLang();
    const [filter, setFilter] = useState<FilterKey>('all');

    const all = useMemo(() => Object.values(projects), [projects]);
    // Only show filters that have at least one project.
    const filters: FilterKey[] = useMemo(
        () => ['all', ...FILTER_ORDER.filter(f => all.some(p => p.filter === f))],
        [all]
    );
    // Icons are drawn by lucide after render, so redraw when the cards change.
    useEffect(() => {
        window.lucide?.createIcons({ attrs: { 'stroke-width': 1.5 } });
    }, [filter]);

    const shown = filter === 'all' ? all : all.filter(p => p.filter === filter);

    return (
        <section id="portfolio" className="bg-white dark:bg-dark-900 border-t border-black/5 dark:border-white/5">
            <div className="px-6 md:px-12 pt-20 md:pt-32 pb-12 md:pb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
                <div className="space-y-6">
                    <span className="text-[10px] uppercase tracking-[0.3em] opacity-60 font-bold block">{tr(UI.portfolio.eyebrow)}</span>
                    <h2 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter leading-[0.9] max-w-4xl">
                        {tr(UI.portfolio.title1)} <br />
                        <span className="text-black/30 dark:text-white/30">{tr(UI.portfolio.title2)}</span>
                    </h2>
                </div>
                <div className="max-w-sm space-y-4">
                    <p className="text-sm md:text-base text-black/60 dark:text-white/60 font-light leading-relaxed">
                        {tr(UI.portfolio.intro)}
                    </p>
                    <span className="block text-[10px] uppercase tracking-[0.3em] font-bold opacity-40">
                        {all.length} {tr(UI.portfolio.count)}
                    </span>
                </div>
            </div>

            <div className="px-6 md:px-12 pb-10 flex gap-2 overflow-x-auto hide-scrollbar" role="tablist">
                {filters.map(f => (
                    <button
                        key={f}
                        role="tab"
                        aria-selected={filter === f}
                        onClick={() => setFilter(f)}
                        className={`flex-shrink-0 px-5 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-bold border transition-all duration-300 ${
                            filter === f
                                ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                                : 'border-black/10 dark:border-white/10 text-black/60 dark:text-white/60 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white'
                        }`}
                    >
                        {tr(UI.portfolio.filters[f])}
                    </button>
                ))}
            </div>

            <div key={filter} className="px-6 md:px-12 pb-24 md:pb-32 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
                {shown.map((project, index) => (
                    <PortfolioCard key={project.key} project={project} index={index} onOpen={() => onOpenProject(project.key)} />
                ))}
            </div>
        </section>
    );
};

export default Portfolio;
