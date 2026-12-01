import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type Lang = 'vi' | 'en';

/** A piece of text in both languages. */
export interface L {
    vi: string;
    en: string;
}

const STORAGE_KEY = 'lang';

/** Vietnamese is the default. `?lang=en` in the URL (for sharing) wins over the saved choice. */
const initialLang = (): Lang => {
    try {
        const fromUrl = new URLSearchParams(window.location.search).get('lang');
        if (fromUrl === 'en' || fromUrl === 'vi') return fromUrl;
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === 'en' || saved === 'vi') return saved;
    } catch {
        /* storage blocked: fall through to the default */
    }
    return 'vi';
};

interface LangContextValue {
    lang: Lang;
    setLang: (lang: Lang) => void;
    /** Pick the current language from a bilingual value. */
    tr: (text: L) => string;
}

const LangContext = createContext<LangContextValue | null>(null);

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [lang, setLangState] = useState<Lang>(initialLang);

    useEffect(() => {
        document.documentElement.lang = lang;
        try {
            window.localStorage.setItem(STORAGE_KEY, lang);
        } catch {
            /* ignore */
        }
    }, [lang]);

    const setLang = useCallback((next: Lang) => {
        setLangState(next);
        // Keep a shareable URL in sync without reloading.
        try {
            const url = new URL(window.location.href);
            if (next === 'en') url.searchParams.set('lang', 'en');
            else url.searchParams.delete('lang');
            window.history.replaceState(window.history.state, '', url.toString());
        } catch {
            /* ignore */
        }
    }, []);

    const value = useMemo<LangContextValue>(() => ({ lang, setLang, tr: (text: L) => text[lang] }), [lang, setLang]);

    return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

export const useLang = (): LangContextValue => {
    const ctx = useContext(LangContext);
    if (!ctx) throw new Error('useLang must be used inside LangProvider');
    return ctx;
};

/** Site copy that isn't tied to a project. */
export const UI = {
    nav: {
        portfolio: { vi: 'Dự án', en: 'Portfolio' },
        clients: { vi: 'Khách hàng', en: 'Clients' },
        services: { vi: 'Dịch vụ', en: 'Services' },
        testimonials: { vi: 'Đánh giá', en: 'Testimonials' },
        contact: { vi: 'Liên hệ', en: 'Contact' },
        getInTouch: { vi: 'Liên hệ', en: 'Get in touch' },
        role: { vi: 'Growth Marketer', en: 'Growth Marketer' },
        switchTo: { vi: 'Switch to English', en: 'Chuyển sang tiếng Việt' },
    },
    hero: {
        lines: {
            vi: [
                [{ text: 'Kiến tạo', highlight: false }, { text: 'giải pháp', highlight: true }],
                [{ text: 'marketing số', highlight: true }],
                [{ text: 'giúp thương hiệu', highlight: false }],
                [{ text: 'tăng trưởng', highlight: true }],
            ],
            en: [
                [{ text: 'Crafting', highlight: false }, { text: 'digital', highlight: true }],
                [{ text: 'marketing', highlight: true }],
                [{ text: 'solution', highlight: false }],
                [{ text: 'that help', highlight: false }, { text: 'brand grow', highlight: true }],
            ],
        },
        intro: {
            vi: 'Suốt nửa thập kỷ qua, mình đã giúp khách hàng biến thương hiệu của họ thành những hệ thống tạo ra doanh thu. Nếu tăng trưởng quan trọng với bạn, bạn đã đến đúng nơi.',
            en: 'For half a decade, I have been helping clients transform their brands into systems that create revenue. If growth matters to you, then you have come to the right place.',
        },
        status: { vi: 'Trạng thái', en: 'Status' },
        available: { vi: 'Đang nhận dự án', en: 'Available for projects' },
    },
    marquee: {
        vi: ['Chiến lược', 'Thiết kế', 'Phát triển', 'Hiệu suất'],
        en: ['Strategy', 'Design', 'Development', 'Performance'],
    },
    featured: {
        eyebrow: { vi: 'Dự án chọn lọc', en: 'Selected work' },
        title1: { vi: 'Case study', en: 'Featured' },
        title2: { vi: 'nổi bật.', en: 'Case studies.' },
        caseStudy: { vi: 'Xem case study', en: 'Case study' },
        next: { vi: 'Case tiếp theo', en: 'Next case' },
        wins: { vi: 'Kết quả đo được', en: 'Performance wins' },
        prev: { vi: 'Dự án trước', en: 'Previous project' },
        nextAria: { vi: 'Dự án tiếp theo', en: 'Next project' },
    },
    portfolio: {
        eyebrow: { vi: 'Portfolio', en: 'Portfolio' },
        title1: { vi: 'Toàn bộ dự án.', en: 'All work.' },
        title2: { vi: 'Số liệu thật.', en: 'Real numbers.' },
        intro: {
            vi: 'Mỗi dự án ghi rõ vấn đề, mình đã làm gì và kết quả đo được. Bấm vào để xem chi tiết.',
            en: 'Each project shows the problem, what I did and what changed. Click one to see the details.',
        },
        count: { vi: 'dự án', en: 'projects' },
        view: { vi: 'Xem dự án', en: 'View project' },
        video: { vi: 'Video', en: 'Video' },
        filters: {
            all: { vi: 'Tất cả', en: 'All' },
            ads: { vi: 'Quảng cáo & tìm khách', en: 'Lead gen & ads' },
            auto: { vi: 'Automation & CRM', en: 'Automation & CRM' },
            video: { vi: 'Video & sáng tạo', en: 'Video & creative' },
            web: { vi: 'Website & thương hiệu', en: 'Websites & brand' },
        },
    },
    brands: { title: { vi: 'Được các thương hiệu lớn tin chọn', en: 'Trusted by the best' } },
    testimonials: {
        eyebrow: { vi: 'Đánh giá từ khách hàng cũ', en: 'Testimonial from past client' },
        title1: { vi: 'Phản hồi', en: 'Trusted' },
        title2: { vi: 'đáng tin.', en: 'Feedback.' },
    },
    services: {
        eyebrow: { vi: 'Dịch vụ', en: 'Services' },
        title1: { vi: 'Digital Marketing', en: 'Integrated' },
        title2: { vi: 'tích hợp.', en: 'Digital Marketing.' },
        intro: {
            vi: 'Mình xây những hệ thống dựa trên dữ liệu, thu hẹp khoảng cách giữa bản sắc thương hiệu sáng tạo và hiệu quả doanh thu đo được.',
            en: 'I build data-driven systems that bridge the gap between creative brand identity and measurable revenue performance.',
        },
        inquire: { vi: 'Trao đổi chiến lược', en: 'Inquire for strategy' },
        items: [
            {
                title: { vi: 'Chiến lược tăng trưởng', en: 'Growth Strategy' },
                desc: {
                    vi: 'Sự đồng bộ là chìa khóa để scale.\n\nMình giúp các thương hiệu cao cấp xác định định vị, định hướng sáng tạo và phễu tìm khách — biến marketing rời rạc thành một hệ thống tạo ra doanh thu.',
                    en: 'Alignment is the key to scale.\n\nI help luxury brands define positioning, creative direction, and acquisition funnels — turning scattered marketing into a revenue-generating system.',
                },
            },
            {
                title: { vi: 'Quảng cáo hiệu quả', en: 'Performance Ads' },
                desc: {
                    vi: 'Quảng cáo là khoản đầu tư, không phải chi phí.\n\nMình scale hệ thống quảng cáo trả phí để tìm lead có ý định mua cao, tập trung vào hiệu quả doanh thu trên Meta, Google và LinkedIn Ads.',
                    en: 'Ads are an investment, not a cost.\n\nI scale paid media systems for high-intent lead acquisition, focusing on revenue efficiency across Meta, Google, and LinkedIn Ads.',
                },
            },
            {
                title: { vi: 'AI & Automation', en: 'AI & Automation' },
                desc: {
                    vi: 'Đòn bẩy quyết định ai là người thắng.\n\nMình xây hệ thống website siêu nhanh, chuẩn SEO và automation giúp gỡ bỏ điểm nghẽn trong chu trình bán hàng — từ lúc thu lead đến khi chốt sale.',
                    en: 'Leverage decides who wins.\n\nI build lightning-fast, SEO-optimized web systems and automation that removes friction from the sales cycle — from lead capture to final close.',
                },
            },
        ],
    },
    belief: {
        vi: 'Phần lớn marketing thất bại vì chậm, tốn kém và xa rời thực tế. Mình giúp khách hàng xây hệ thống tinh gọn, triển khai nhanh, dồn lực vào cái hiệu quả và cắt bỏ cái không.',
        en: 'Most marketing fails because it’s slow, expensive, and disconnected from reality. I help clients build lean systems, deploy fast, double down on what works, and cut what doesn’t.',
    },
    contact: {
        eyebrow: { vi: 'Bắt đầu dự án', en: 'Start a project' },
        title1: { vi: 'Cùng xây dựng', en: "Let's build" },
        title2: { vi: 'tương lai.', en: 'the future.' },
        intro: {
            vi: 'Mình hiện đang nhận dự án freelance và hợp tác. Hãy kể mình nghe về tầm nhìn của bạn.',
            en: "I'm currently available for freelance projects and collaborations. Tell me about your vision.",
        },
        book: { vi: 'Đặt lịch gọi trao đổi', en: 'Book a discovery call' },
        name: { vi: 'Tên của bạn', en: 'Your name' },
        email: { vi: 'Email', en: 'Email address' },
        details: { vi: 'Chi tiết dự án', en: 'Project details' },
        send: { vi: 'Gửi yêu cầu', en: 'Send inquiry' },
        sending: { vi: 'Đang gửi...', en: 'Sending...' },
        received: { vi: 'Đã nhận', en: 'Received' },
        receivedText: {
            vi: 'Mình sẽ đọc và phản hồi bạn trong vòng 24 giờ.',
            en: "I'll review your inquiry and get back to you within 24 hours.",
        },
        sendAnother: { vi: 'Gửi thêm', en: 'Send another' },
        error: {
            vi: 'Gửi chưa được. Bạn thử lại giúp mình nhé.',
            en: 'There was an error submitting your message. Please try again.',
        },
        networkError: {
            vi: 'Có lỗi xảy ra. Bạn kiểm tra kết nối rồi thử lại nhé.',
            en: 'An error occurred. Please check your connection and try again.',
        },
    },
    modal: {
        title: { vi: 'Đặt lịch gọi trao đổi', en: 'Book a discovery call' },
        intro: {
            vi: 'Điền form bên dưới, mình sẽ liên hệ để chốt giờ gọi.',
            en: "Fill out the form below and I'll get back to you to schedule a call.",
        },
        submit: { vi: 'Gửi yêu cầu', en: 'Request a call' },
        submitting: { vi: 'Đang gửi...', en: 'Submitting...' },
        sent: { vi: 'Đã gửi yêu cầu', en: 'Request sent' },
        sentText: {
            vi: 'Cảm ơn bạn! Mình sẽ liên hệ sớm để chốt thời gian.',
            en: "Thank you! I'll get back to you shortly to finalize a time.",
        },
        close: { vi: 'Đóng', en: 'Close' },
    },
    project: {
        loading: { vi: 'Đang mở dự án...', en: 'Loading project...' },
        scope: { vi: 'Phạm vi', en: 'Scope' },
        year: { vi: 'Năm', en: 'Year' },
        client: { vi: 'Khách hàng', en: 'Client' },
        liveSite: { vi: 'Xem website', en: 'Visit live site' },
        social: { vi: 'Xem mạng xã hội', en: 'Visit social media' },
        overview: { vi: 'Tổng quan', en: 'Overview' },
        results: { vi: 'Kết quả', en: 'Results' },
        gallery: { vi: 'Hình ảnh', en: 'Gallery' },
        back: { vi: 'Quay lại', en: 'Back to index' },
        close: { vi: 'Đóng dự án', en: 'Close project' },
    },
    footer: {
        tagline: {
            vi: 'Một digital growth marketer xây dựng những hệ thống của tương lai.',
            en: 'A digital growth marketer building the systems of tomorrow.',
        },
        localTime: { vi: 'Giờ địa phương', en: 'Local time' },
        rights: { vi: 'Bảo lưu mọi quyền', en: 'All rights reserved' },
    },
} as const;
