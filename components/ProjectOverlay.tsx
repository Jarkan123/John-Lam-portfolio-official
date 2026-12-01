import React, { useEffect, useRef, useState, useCallback } from 'react';
import type { Project, LightboxImage } from '../types';
import Icon from './Icon';
import { UI, useLang } from '../i18n';

interface ProjectOverlayProps {
    project: Project | null;
    onClose: () => void;
    onOpenLightbox: (images: LightboxImage[], startIndex: number) => void;
}

const ProjectOverlay: React.FC<ProjectOverlayProps> = ({ project, onClose, onOpenLightbox }) => {
    const { lang, tr } = useLang();
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const checkForScrollability = useCallback(() => {
        const el = scrollContainerRef.current;
        if (el) {
            const hasOverflow = el.scrollWidth > el.clientWidth;
            setCanScrollLeft(el.scrollLeft > 0);
            setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
        }
    }, []);

    useEffect(() => {
        if (project) {
            overlayRef.current?.scrollTo({ top: 0 });
            // Need to re-run lucide when content changes
            setTimeout(() => window.lucide?.createIcons({ attrs: { 'stroke-width': 1.5 } }), 100);

            const el = scrollContainerRef.current;
            if (el) {
                el.scrollTo({ left: 0 });
                // Check scrollability shortly after content is rendered
                setTimeout(checkForScrollability, 100);
                el.addEventListener('scroll', checkForScrollability, { passive: true });
                window.addEventListener('resize', checkForScrollability);
                return () => {
                    el.removeEventListener('scroll', checkForScrollability);
                    window.removeEventListener('resize', checkForScrollability);
                };
            }
        }
    }, [project, checkForScrollability]);

    useEffect(() => {
        if (!project) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [project, onClose]);

    useEffect(() => {
        if (project) setTimeout(() => window.lucide?.createIcons({ attrs: { 'stroke-width': 1.5 } }), 50);
    }, [lang, project]);

    const scroll = (direction: 'left' | 'right') => {
        const el = scrollContainerRef.current;
        if (el) {
            const scrollAmount = el.clientWidth * 0.8;
            el.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    if (!project) {
        return (
            <div id="project-overlay" className="fixed inset-0 bg-white dark:bg-dark-900 z-[80] translate-y-full transition-transform duration-700 ease-custom overflow-y-auto">
            </div>
        );
    }

    const gallery: LightboxImage[] = (project.gallery || []).map(image => ({
        imageUrl: image.imageUrl,
        description: tr(image.description),
    }));

    return (
        <div ref={overlayRef} id="project-overlay" className="fixed inset-0 bg-white dark:bg-dark-900 z-[80] transition-transform duration-700 ease-custom translate-y-0 overflow-y-auto">
            <button onClick={onClose} aria-label={tr(UI.project.close)} className="fixed top-20 md:top-24 right-4 md:right-8 z-[120] w-11 h-11 bg-white/90 text-black dark:bg-black/70 dark:text-white backdrop-blur-md rounded-full flex items-center justify-center shadow-lg hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
                <Icon name="x" className="w-4 h-4" />
            </button>
            <div id="project-content" className="min-h-screen">
                {/* Header: photo when there is one, otherwise a plain dark band with the key number. */}
                {project.heroImg ? (
                    <div className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden">
                        <img src={project.heroImg} className="w-full h-full object-cover" alt={tr(project.title)} />
                        <div className="absolute inset-0 bg-black/30"></div>
                        <div className="absolute bottom-0 left-0 p-6 md:p-12 w-full">
                            <span className="text-white/80 text-xs uppercase tracking-widest border border-white/20 px-3 py-1 rounded-full backdrop-blur-sm">{tr(project.cat)}</span>
                            <h1 className="text-white font-display text-5xl md:text-8xl uppercase tracking-tighter mt-4">{tr(project.title)}</h1>
                        </div>
                    </div>
                ) : (
                    <div className="relative w-full bg-black text-white overflow-hidden">
                        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-28 md:pt-36 pb-12 md:pb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
                            <div className="max-w-4xl">
                                <span className="text-white/80 text-xs uppercase tracking-widest border border-white/20 px-3 py-1 rounded-full">{tr(project.cat)}</span>
                                <h1 className="font-display text-4xl md:text-7xl uppercase tracking-tighter leading-[0.95] mt-6">{tr(project.title)}</h1>
                                {project.impactStatement && (
                                    <p className="mt-6 text-lg md:text-2xl font-light text-white/80 max-w-2xl">{tr(project.impactStatement)}</p>
                                )}
                            </div>
                            <div className="flex-shrink-0">
                                <span className="block font-display text-7xl md:text-9xl tracking-tighter leading-none">{project.headline.num}</span>
                                <span className="block mt-2 text-sm uppercase tracking-[0.25em] text-white/60">{tr(project.headline.unit)}</span>
                            </div>
                        </div>
                    </div>
                )}

                <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-12 gap-12 bg-white dark:bg-dark-900 text-black dark:text-white">
                    <div className="md:col-span-4 space-y-8">
                        <div className="border-t border-black/10 dark:border-white/10 pt-4">
                            <span className="block text-[10px] uppercase tracking-widest opacity-50 mb-2">{tr(UI.project.client)}</span>
                            <span className="text-lg font-display">{tr(project.client)}</span>
                        </div>
                        <div className="border-t border-black/10 dark:border-white/10 pt-4">
                            <span className="block text-[10px] uppercase tracking-widest opacity-50 mb-2">{tr(UI.project.scope)}</span>
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map(t => <span key={t} className="text-sm border border-black/10 dark:border-white/10 px-2 py-1 rounded">{t}</span>)}
                            </div>
                        </div>
                        <div className="border-t border-black/10 dark:border-white/10 pt-4">
                            <span className="block text-[10px] uppercase tracking-widest opacity-50 mb-2">{tr(UI.project.year)}</span>
                            <span className="text-lg font-display">{project.year}</span>
                        </div>
                        {(project.liveSiteUrl || project.socialMediaUrl) && (
                            <div className="border-t border-black/10 dark:border-white/10 pt-4 space-y-4">
                                {project.liveSiteUrl && (
                                    <a href={project.liveSiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full py-4 bg-black dark:bg-white text-white dark:text-black uppercase tracking-widest text-xs font-medium hover:opacity-80 transition-opacity">
                                        {tr(UI.project.liveSite)}
                                    </a>
                                )}
                                {project.socialMediaUrl && (
                                    <a href={project.socialMediaUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full py-4 bg-transparent border border-black/20 dark:border-white/20 text-black dark:text-white uppercase tracking-widest text-xs font-medium hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
                                        {tr(UI.project.social)}
                                    </a>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="md:col-span-8">
                        <h3 className="font-display text-2xl uppercase tracking-tight mb-6">{tr(UI.project.overview)}</h3>
                        <p className="text-lg md:text-xl font-light leading-relaxed opacity-80 mb-12">
                            {tr(project.desc)}
                        </p>

                        {project.measuredImpact && project.measuredImpact.length > 0 && (
                            <div className="mb-12">
                                <h3 className="font-display text-2xl uppercase tracking-tight mb-6">{tr(UI.project.results)}</h3>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {project.measuredImpact.map((impact, idx) => (
                                        <li key={idx} className="flex items-start gap-3 p-5 rounded-xl bg-light-100 dark:bg-dark-800 border border-black/5 dark:border-white/5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2.5 flex-shrink-0"></span>
                                            <span className="text-base leading-snug">{tr(impact)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {project.video && (
                            <div className="mb-12 flex justify-center bg-light-100 dark:bg-dark-800 rounded-xl py-8">
                                <video
                                    key={project.video.src}
                                    src={project.video.src}
                                    poster={project.video.poster}
                                    controls
                                    playsInline
                                    preload="metadata"
                                    className="w-full max-w-[360px] aspect-[9/16] rounded-xl bg-black object-cover"
                                />
                            </div>
                        )}

                        {gallery.length > 0 ? (
                            <div>
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="font-display text-2xl uppercase tracking-tight">{tr(UI.project.gallery)}</h3>
                                    <div className="flex items-center gap-4">
                                        <button onClick={() => scroll('left')} disabled={!canScrollLeft} className="w-10 h-10 flex items-center justify-center rounded-full border border-black/10 dark:border-white/10 text-black/60 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                                            <Icon name="arrow-left" className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => scroll('right')} disabled={!canScrollRight} className="w-10 h-10 flex items-center justify-center rounded-full border border-black/10 dark:border-white/10 text-black/60 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                                            <Icon name="arrow-right" className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                                <div ref={scrollContainerRef} className="flex overflow-x-auto gap-4 pb-4 hide-scrollbar snap-x">
                                    {gallery.map((image, index) => (
                                        <figure key={index} className="flex-shrink-0 w-[85%] md:w-[48%] snap-start">
                                            <div onClick={() => onOpenLightbox(gallery, index)} className="relative aspect-[4/3] w-full rounded-lg overflow-hidden cursor-pointer group border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5">
                                                <img src={image.imageUrl} alt={image.description} loading="lazy" className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" />
                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                                                    <Icon name="zoom-in" className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                                </div>
                                            </div>
                                            <figcaption className="mt-3 text-sm opacity-60 leading-snug">{image.description}</figcaption>
                                        </figure>
                                    ))}
                                </div>
                            </div>
                        ) : project.detailImg && (
                             <div className="space-y-8">
                                <div className="bg-black/5 dark:bg-white/5 rounded-lg overflow-hidden border border-black/5 dark:border-white/5">
                                    <img src={project.detailImg} className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700" alt="Detail"/>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="border-t border-black/5 dark:border-white/5 py-24 text-center bg-light-100 dark:bg-dark-800 text-black dark:text-white">
                    <button onClick={onClose} className="group inline-flex flex-col items-center gap-4">
                        <span className="text-[10px] uppercase tracking-widest opacity-40">{tr(UI.project.back)}</span>
                        <span className="font-display text-4xl uppercase tracking-tighter group-hover:opacity-50 transition-opacity">{tr(UI.project.close)}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProjectOverlay;
