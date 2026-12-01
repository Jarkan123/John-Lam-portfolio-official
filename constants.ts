import type { Project, ProjectKey } from './types';

/**
 * All projects, in the order the Portfolio grid shows them.
 * `featured: true` also puts a project in the big slider at the top.
 * Images for new projects go in /public/portfolio and are referenced as "/portfolio/<file>".
 */
export const PROJECTS: Record<ProjectKey, Project> = {
    gomedia: {
        key: 'gomedia',
        title: { vi: 'Tìm khách bất động sản quy mô lớn', en: 'Real Estate Lead Gen at Scale' },
        client: { vi: 'GoMedia', en: 'GoMedia' },
        cat: { vi: 'Bất động sản · Meta Ads', en: 'Real estate · Meta ads' },
        year: '2025',
        filter: 'ads',
        headline: { num: '~$22', unit: { vi: 'mỗi lead', en: 'per lead' } },
        impactStatement: {
            vi: '1.240+ lead trong 1 tháng cho hơn 80 dự án mở bán',
            en: '1,240+ leads in one month across 80+ property launches',
        },
        desc: {
            vi: 'Cùng GoMedia, mình chạy tìm khách cho một doanh nghiệp bất động sản mở bán hàng chục dự án cùng lúc, cần lead mua và lead bán đã lọc cho từng dự án. Mình chạy hơn 260 chiến dịch Meta trên form và landing page có Pixel + CAPI. Mọi lead tự vào GoHighLevel, được gắn tag theo nguồn, dự án và khu vực, rồi một chatbot WhatsApp hỏi và lọc lead trong khoảng 2 phút trước khi chuyển cho sale.',
            en: 'With GoMedia, I ran lead generation for a real estate business launching dozens of projects at once, each needing qualified buyer and seller leads. I ran 260+ Meta campaigns on lead forms and landing pages with Pixel + CAPI. Every lead lands in GoHighLevel tagged by source, project and location, and a WhatsApp chatbot qualifies it in about 2 minutes before it reaches an agent.',
        },
        measuredImpact: [
            { vi: 'Trung bình ~$22 mỗi lead trên $27,7K ngân sách trong 1 tháng', en: '~$22 average cost per lead on $27.7K of spend in one month' },
            { vi: 'Một chiến dịch ra 717 lead, $19,38 mỗi lead', en: '717 leads from one campaign at $19.38 each' },
            { vi: 'Hơn 260 chiến dịch cho hơn 80 dự án', en: '260+ campaigns across 80+ property launches' },
            { vi: 'Lead được chatbot lọc trong khoảng 2 phút, không nhập tay', en: 'Leads qualified by chatbot in about 2 minutes, no manual entry' },
        ],
        tags: ['Meta Lead Ads', 'Landing pages', 'Pixel + CAPI', 'GoHighLevel', 'WhatsApp bot'],
        coverImg: '/portfolio/gomedia-cover.webp',
        gallery: [
            { imageUrl: '/portfolio/gomedia-cover.webp', description: { vi: '1.240+ lead trong 1 tháng, trung bình $22 mỗi lead.', en: '1,240+ leads in one month at a $22 average cost per lead.' } },
            { imageUrl: '/portfolio/gomedia-1-ads-manager.webp', description: { vi: 'Ads Manager: 262 chiến dịch, lead mua từ dự án mới mở bán, lead bán từ chiến dịch định giá nhà.', en: 'Ads Manager: 262 campaigns. Buyer leads from new launches, seller leads from home valuation campaigns.' } },
            { imageUrl: '/portfolio/gomedia-2-lead-flow.webp', description: { vi: 'Từ cú click quảng cáo đến sale, không cần làm tay.', en: 'From ad click to agent, with no manual work.' } },
            { imageUrl: '/portfolio/gomedia-3-crm.webp', description: { vi: 'Mỗi lead được gắn tag ngay khi vào CRM.', en: 'Every lead tagged the moment it arrives in the CRM.' } },
            { imageUrl: '/portfolio/gomedia-4-chatbot.webp', description: { vi: 'Chatbot WhatsApp lọc lead trong khoảng 2 phút.', en: 'WhatsApp chatbot qualifies each lead in about 2 minutes.' } },
            { imageUrl: '/portfolio/gomedia-5-pipeline.webp', description: { vi: 'Pipeline tự chia lead vào đúng giai đoạn.', en: 'Workflows move each lead to the right pipeline stage.' } },
        ],
    },
    b2bSaas: {
        key: 'b2bSaas',
        title: { vi: 'Tìm khách B2B SaaS ra lịch hẹn sale', en: 'B2B SaaS Lead Gen That Books Sales Calls' },
        client: { vi: 'Khách hàng bảo mật', en: 'Confidential client' },
        cat: { vi: 'B2B SaaS · Meta Ads + Automation', en: 'B2B SaaS · Meta ads + automation' },
        year: '2026',
        filter: 'auto',
        headline: { num: '−68%', unit: { vi: 'chi phí mỗi lead', en: 'cost per lead' } },
        impactStatement: {
            vi: 'Chi phí mỗi lead từ $89,55 xuống $28,84, số lead gấp khoảng 2,6 lần',
            en: 'Cost per lead from $89.55 to $28.84, with about 2.6x more leads',
        },
        desc: {
            vi: 'Một công ty phần mềm B2B đang trả quá nhiều cho mỗi lead. Mình dùng Zapier đẩy mọi lead từ Meta vào bảng chấm điểm và GoHighLevel. Lead đạt chuẩn được gửi ngược về Meta qua CAPI để Meta tối ưu theo chất lượng, không chỉ theo số form. Bot WhatsApp trả lời ngay, chuỗi chăm sóc 30 ngày giữ lead ấm đến buổi gọi với sale.',
            en: 'A B2B software company was paying too much per lead. Zapier now sends every Meta lead to a scoring sheet and GoHighLevel. Qualified leads go back to Meta through CAPI, so it optimises for quality, not just form fills. A WhatsApp bot replies instantly and a 30-day drip keeps leads warm until the sales call.',
        },
        measuredImpact: [
            { vi: 'Chi phí mỗi lead giảm 68%: $89,55 xuống $28,84', en: 'Cost per lead down 68%: $89.55 to $28.84' },
            { vi: 'Số lead gấp khoảng 2,6 lần với ngân sách ít hơn 15%', en: 'About 2.6x more leads on 15% less ad spend' },
            { vi: 'Tỷ lệ lead đạt chuẩn từ 46% lên 80%', en: 'Qualified rate up from 46% to 80%' },
            { vi: '124 cuộc hẹn sale khách đã đến', en: '124 sales appointments that showed up' },
        ],
        tags: ['Meta Lead Ads', 'Zapier', 'Google Sheets', 'CAPI', 'GoHighLevel', 'WhatsApp'],
        coverImg: '/portfolio/b2b-cover.webp',
        gallery: [
            { imageUrl: '/portfolio/b2b-cover.webp', description: { vi: 'Chi phí mỗi lead giảm 68%.', en: 'Cost per lead cut by 68%.' } },
            { imageUrl: '/portfolio/b2b-1-cpl.webp', description: { vi: 'Cùng tài khoản, trước và sau: $89,55 xuống $28,84 mỗi lead.', en: 'Same ad account, before and after: $89.55 to $28.84 per lead.' } },
            { imageUrl: '/portfolio/b2b-2-flow.webp', description: { vi: 'Hệ thống học được thế nào là lead tốt.', en: 'A lead system that learns what a good lead looks like.' } },
            { imageUrl: '/portfolio/b2b-3-sheet.webp', description: { vi: 'Mỗi lead được chấm điểm rồi gửi ngược về Meta.', en: 'Every lead scored, then fed back to Meta.' } },
            { imageUrl: '/portfolio/b2b-4-nurture.webp', description: { vi: 'Trả lời WhatsApp ngay, rồi chăm sóc 30 ngày.', en: 'Instant WhatsApp reply, then a 30-day drip.' } },
            { imageUrl: '/portfolio/b2b-5-appointments.webp', description: { vi: 'Theo dõi đến tận cuộc hẹn khách đã đến.', en: 'Tracked all the way to a showed appointment.' } },
        ],
    },
    o2h2o: {
        key: 'o2h2o',
        title: { vi: 'O2H2O Vietnam', en: 'O2H2O Vietnam' },
        client: { vi: 'O2H2O', en: 'O2H2O' },
        cat: { vi: 'Thương hiệu du thuyền & chuyên cơ cao cấp', en: 'Luxury Yacht & Private Jet Brand' },
        year: '2025',
        filter: 'web',
        featured: true,
        headline: { num: '3x', unit: { vi: 'booking trong 90 ngày', en: 'bookings in 90 days' } },
        impactStatement: {
            vi: 'Booking tăng gấp 3 và mở thành công thị trường mới',
            en: 'Tripled Bookings and Led a Successful New-Market Launch',
        },
        desc: {
            vi: 'O2H2O hoạt động trong mảng mà niềm tin quyết định tất cả: vào thị trường mới không chỉ cần được thấy, mà cần được tin ngay. Mình dẫn dắt chiến lược vào thị trường trên kênh số và xây lại hệ thống tìm khách để sẵn sàng scale.',
            en: 'O2H2O operates in a highly trust-driven segment where entering a new market requires more than visibility — it requires immediate credibility. I led the digital market-entry strategy while rebuilding O2H2O’s acquisition system to support scale.',
        },
        measuredImpact: [
            { vi: 'Booking hàng tháng tăng gấp 3 trong 90 ngày', en: '3× increase in monthly bookings within 90 days' },
            { vi: 'Mở thị trường mới với lead chất lượng', en: 'Successful launch in a new market with qualified leads' },
            { vi: 'Traffic tự nhiên tăng 170% từ các tìm kiếm có ý định mua', en: '+170% organic traffic growth from high-intent searches' },
            { vi: 'Đều đặn có khách inbound là founder và khách hàng cao cấp (HNWI)', en: 'Consistent inbound from founders & HNWI profiles' },
        ],
        tags: ['Growth Strategy', 'Website', 'Branding', 'Meta ads', 'CRM & Automation', 'Looker Studio'],
        coverImg: 'https://i.ibb.co/Vp5KgZhz/20240916-14719-piero-lissoni-sanlorenzo-yacht-50-steel-11.webp',
        heroImg: 'https://bombardier.com/sites/default/files/styles/retina_2700x900/public/2024-10/16A0029_2024_V2-copy-Global-8000-2085x932.jpg.webp?itok=cnBsGzgO',
        liveSiteUrl: 'https://www.o2xh2o.com/',
        socialMediaUrl: 'https://www.facebook.com/O2H2O.Vietnam/',
        gallery: [
            {
                imageUrl: 'https://i.ibb.co/JjdsyRGY/Case-Study-O2-H2-O.png',
                description: {
                    vi: 'Kế hoạch ra thị trường trọn vẹn: giọng thương hiệu, nhận diện và chỉ số thành công.',
                    en: 'Complete go-to-market plan — defining brand voice, identity, and success metrics.',
                },
            },
            {
                imageUrl: 'https://i.ibb.co/0R8H5bYr/Case-Study-O2-H2-O-1.png',
                description: {
                    vi: 'Website chuẩn SEO, biến sự quan tâm của khách cao cấp thành yêu cầu tư vấn.',
                    en: 'SEO-ready website designed to convert high-net-worth interest into qualified inquiries.',
                },
            },
        ],
    },
    bysassy: {
        key: 'bysassy',
        title: { vi: 'Website tạp chí Bysassy', en: 'Bysassy Editorial Website' },
        client: { vi: 'By Sassy', en: 'By Sassy' },
        cat: { vi: 'Website tạp chí cao cấp', en: 'Luxury Editorial Website' },
        year: '2024',
        filter: 'web',
        featured: true,
        headline: { num: '30', unit: { vi: 'ngày để ra mắt', en: 'days to launch' } },
        impactStatement: {
            vi: 'Thiết kế và ra mắt trọn website tạp chí trong 30 ngày',
            en: 'Designed and launched the full editorial website in 30 days',
        },
        desc: {
            vi: 'By Sassy là tạp chí online cao cấp về bất động sản, đồng hồ và du lịch hạng sang. Dự án tập trung xây một nền tảng xuất bản lấy nội dung làm trung tâm, cân bằng giữa thẩm mỹ biên tập với tốc độ và khả năng mở rộng lâu dài.',
            en: 'By Sassy is a luxury editorial website covering real estate, fine watchmaking, and high-end travel. The project focused on building a content-first publishing platform that balances editorial aesthetics with long-term performance and scalability.',
        },
        measuredImpact: [
            { vi: 'Ra mắt trọn website trong 30 ngày, từ cấu trúc đến triển khai', en: 'Launched the full editorial website in 30 days, from structure to deployment' },
            { vi: 'Hiệu quả SEO tăng 120% giai đoạn đầu nhờ cấu trúc site và nội dung theo nhu cầu tìm kiếm', en: '+120% improvement in SEO performance within the initial growth phase through structured site architecture and search-led content strategy' },
            { vi: 'Tải trang dưới 2 giây trên các template chính', en: 'Sub-2-second page load speed achieved across key templates, delivering a smooth, editorial-grade reading experience' },
        ],
        tags: ['Website Development', 'Editorial Design', 'SEO', 'CMS Architecture'],
        coverImg: 'https://bysassy.com/wp-content/uploads/2025/11/SIDG11064_474-St-Kilda-Rd_E01_Hero_44_7333-1-scaled.jpg',
        heroImg: 'https://bysassy.com/wp-content/uploads/2025/11/SIDG11064_474-St-Kilda-Rd_E01_Hero_44_7333-1-scaled.jpg',
        liveSiteUrl: 'https://bysassy.com/en/',
        gallery: [
            {
                imageUrl: 'https://i.ibb.co/gL4FMvfH/Bysassy-9.png',
                description: {
                    vi: 'Bố cục lưới lấy nội dung làm trung tâm, dễ đọc và giàu hình ảnh.',
                    en: 'Content-first grid layout designed for readability and visual impact.',
                },
            },
        ],
    },
};
