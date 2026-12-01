import type { L } from './i18n';

export interface GalleryImage {
    imageUrl: string;
    description: L;
}

/** What the lightbox shows: one language already picked. */
export interface LightboxImage {
    imageUrl: string;
    description: string;
}

export type PortfolioFilter = 'ads' | 'auto' | 'video' | 'web';

export interface Project {
    key: string;
    title: L;
    /** Client name shown on the card and in the popup. */
    client: L;
    cat: L;
    year: string;
    desc: L;
    impactStatement?: L;
    measuredImpact?: L[];
    tags: string[];
    /** Which Portfolio filter the project sits under. */
    filter: PortfolioFilter;
    /** The one number the Portfolio card leads with. */
    headline: { num: string; unit: L };
    coverImg: string;
    /** 'top' for tall covers (posters, video frames) so the top stays in view. */
    coverPosition?: 'top' | 'center';
    /** Photo behind the popup title. Leave empty for slide-based cases: the popup uses a plain header. */
    heroImg?: string;
    detailImg?: string;
    /** Vertical (9:16) video shown at the top of the popup. */
    video?: { src: string; poster?: string };
    liveSiteUrl?: string;
    socialMediaUrl?: string;
    gallery?: GalleryImage[];
}

export type ProjectKey = string;
