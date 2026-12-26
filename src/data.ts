import hatilLogo from './assets/logos/hatil-logo.svg'
import ryansLogo from './assets/logos/ryans-logo.svg'
import ishoLogo from './assets/logos/isho-logo.png'
import anzaraLogo from './assets/logos/anzara-logo.png'
import shopiLogo from './assets/logos/shopidevs-logo.svg'
import actsLogo from './assets/logos/actsasset-logo.svg'
import watermanLogo from './assets/logos/watermanbd-logo-sm.webp'
import acwoodLogo from './assets/logos/acwood-logo.png'
import medeasyLogo from './assets/logos/medeasy-logo.svg'
import ftLogo from './assets/logos/ft-cleaning-logo.png'
import growthItin from './assets/growth/google-ads-itin-conv.webp'
import growthClicks from './assets/growth/google-ads-clicks-conv.webp'
import growthAuction from './assets/growth/auction-insights.webp'
import growthCampaigns from './assets/growth/google-ads-campaigns.webp'
import growthWaterman from './assets/growth/ga4-watermanbd.webp'
import growthOrganic90 from './assets/growth/organic-traffic-90days.webp'
import growthOrganicSearch from './assets/growth/organic-search-growth.webp'
import growthShiphospital from './assets/growth/ga4-shiphospital-traffic.webp'
import growthCtr from './assets/growth/google-ads-ctr-conv.webp'
import growthRoas from './assets/growth/google-ads-roas.webp'
import growthCpi from './assets/growth/conversion-cpi-improvement.webp'

export type Project = {
  id: number, name: string, logo: string, intro: string, types: string[], strategy: string[], outcome: string[]
}

export const projects: Project[] = [
  { id: 1, name: 'Hatil Bangladesh', logo: hatilLogo, intro: 'Leading furniture manufacturer in Bangladesh with nationwide presence.', types: ['SEO'],
    strategy: ['Comprehensive e-commerce SEO audit & implementation', 'Technical SEO optimization for site speed & crawlability', 'Content strategy aligned with EEAT principles'],
    outcome: ['Secured top 10 position for 90% target keywords within 5 months', 'Significant improvement in organic traffic & visibility', 'Enhanced user engagement metrics across the platform'] },
  { id: 2, name: 'Ryans Computers', logo: ryansLogo, intro: "One of Bangladesh's largest computer & IT product retailers.", types: ['SEO'],
    strategy: ['E-commerce SEO strategy for 10,000+ product pages', 'Technical audit & mobile optimization', 'Local SEO implementation for multiple store locations'],
    outcome: ['Improved search rankings for competitive tech keywords', 'Increased organic traffic from local searches', 'Better visibility in Google Business Profile 3-pack'] },
  { id: 3, name: 'ISHO Furniture', logo: ishoLogo, intro: 'Premium furniture brand with strong e-commerce presence.', types: ['SEO'],
    strategy: ['Long-term e-commerce SEO over a one-year period', 'Category & product page optimization with keyword expansion', 'Internal linking enhancements & commercial content alignment'],
    outcome: ['Scaled organic daily traffic from ~4,000 to ~9,000 visitors', 'Sustained growth in high-value commercial keywords', 'Significantly strengthened organic visibility & revenue'] },
  { id: 4, name: 'Anzara', logo: anzaraLogo, intro: 'Premium fashion & lifestyle brand with e-commerce focus.', types: ['SEO'],
    strategy: ['Local SEO & Google Business Profile optimization', 'AI-aware content optimization for LLM visibility', 'Schema markup & rich snippet implementation'],
    outcome: ['Earned multiple references on AI Overview', 'Improved local search rankings & map pack visibility', 'Enhanced brand presence in AI-driven search results'] },
  { id: 5, name: 'Shopidevs: Shopify App', logo: shopiLogo, intro: 'Google Ads campaign for Shopify app installation conversions.', types: ['PPC'],
    strategy: ['Google Ads campaign setup & optimization', 'A/B testing ad creatives & landing pages', 'Conversion tracking & bid strategy refinement'],
    outcome: ['Reduced CPI from $32/week to $17/week in just 4 weeks', '47% improvement in cost efficiency', 'Consistent installation volume at lower acquisition cost'] },
  { id: 6, name: 'Acts Asset Ltd', logo: actsLogo, intro: 'Performance marketing and digital asset management partner.', types: ['PPC'],
    strategy: ['Built multi-channel PPC campaigns on Google Search & Display', 'Optimized keyword targeting & structured ad groups', 'Competitor analysis & conversion tracking optimization'],
    outcome: ['Increased paid search visibility with higher CTR than benchmarks', 'Lowered average CPC through bid optimization', 'Boosted conversions & improved lead quality from PPC traffic'] },
  { id: 7, name: 'Waterman BD', logo: watermanLogo, intro: 'Industrial water solutions provider with service focus across Bangladesh.', types: ['SEO', 'PPC'],
    strategy: ['Combined SEO & PPC growth strategy development', 'Technical SEO audit & on-page content optimization', 'Segmented PPC campaigns by service category'],
    outcome: ['Organic visibility improved for high-value service queries', 'PPC delivered quality traffic with strong lead generation', 'Reduced cost per lead through refined audience targeting'] },
  { id: 8, name: 'AC Wood Contracting', logo: acwoodLogo, intro: "Berkshire County's top general contractor specializing in custom builds and renovations.", types: ['SEO', 'PPC'],
    strategy: ['Local SEO with service & location page development', "Geo-targeted Google Ads for Berkshire County's key service areas", 'Strategic bid schedules & ad extensions implementation'],
    outcome: ['Local organic rankings improved for targeted service terms', 'Increased qualified leads from paid campaigns', 'Lower CPA through continuous PPC optimization'] },
  { id: 9, name: 'Medeasy Health', logo: medeasyLogo, intro: 'Digital healthcare platform providing accessible medical services.', types: ['SEO'],
    strategy: ['Comprehensive SEO growth strategy with technical optimization', 'High-intent keyword targeting & content optimization', 'Improved site structure & internal linking alignment'],
    outcome: ['Increased organic traffic from ~2,000 to ~6,000 daily visitors in 9 months', 'Organic-driven sales grew nearly 4×', 'Established search as a major revenue channel'] },
  { id: 10, name: 'F&T Cleaning Services', logo: ftLogo, intro: 'Local residential and commercial cleaning service in Pittsfield, MA.', types: ['SEO'],
    strategy: ['Full website redesign with modern UX & SEO best practices', 'Local SEO with service-specific pages & location targeting', 'On-page optimization & keyword mapping for Pittsfield area'],
    outcome: ['Grew organic traffic from zero to ~600 monthly visitors', 'First-page rankings for all core local service keywords', 'Consistent local visibility & qualified inbound leads'] },
]

export const growthSnaps = [
  { img: growthItin, caption: 'Conversion performance – Google Ads', tags: ['PPC', 'E-commerce'], alt: 'Google Ads dashboard showing 21.2K clicks, $31.7K cost, 1.97K conversions' },
  { img: growthClicks, caption: 'Low CPC campaign growth – Google Ads', tags: ['PPC', 'Lead Gen'], alt: 'Google Ads overview showing 57.1K clicks, 2.99K conversions at $0.06 avg CPC' },
  { img: growthAuction, caption: 'Auction insights – Competitive positioning', tags: ['PPC', 'Local SEO'], alt: 'Google Ads auction insights showing leading impression share' },
  { img: growthCampaigns, caption: 'Campaign scaling – Google Ads', tags: ['PPC', 'E-commerce'], alt: 'Google Ads campaigns showing 46.4K clicks and 3.73K conversions' },
  { img: growthWaterman, caption: 'Organic traffic growth – Google Analytics', tags: ['SEO', 'B2B'], alt: 'GA4 showing traffic acquisition growth with sessions over time' },
  { img: growthOrganic90, caption: 'Steady organic growth – 90-day trend', tags: ['SEO', 'E-commerce'], alt: 'Organic traffic analysis showing consistent 7,000+ daily sessions' },
  { img: growthOrganicSearch, caption: 'Organic search spike – Long-term SEO', tags: ['SEO', 'E-commerce'], alt: 'Google Analytics showing organic search growth from under 20K to over 40K sessions' },
  { img: growthShiphospital, caption: 'Traffic acquisition growth – 672% increase', tags: ['SEO', 'E-commerce'], alt: 'GA4 showing 672% user growth and 587% session growth' },
  { img: growthCtr, caption: 'High CTR & conversion rate – Google Ads', tags: ['PPC', 'Lead Gen'], alt: 'Google Ads showing 7.91% CTR, $7.14 CPC, and 21.23% conversion rate' },
  { img: growthRoas, caption: '130% ROAS campaign performance', tags: ['PPC', 'E-commerce'], alt: 'Google Ads showing $47K spend, 1.38K conversions, and 130% ROAS' },
  { img: growthCpi, caption: 'CPI reduction – $40 to $25', tags: ['PPC', 'App Install'], alt: 'Conversion data showing cost per install improvement from $40 to $25' },
]

// Kept in one place: rendered as the visible FAQ and as FAQPage structured data, so the two never drift apart.
export const faqs = [
  { q: 'What SEO services do you offer?',
    a: 'End-to-end SEO: technical audits and site-speed fixes, e-commerce SEO for category and product pages, local SEO and Google Business Profile optimization, content strategy aligned with E-E-A-T, schema markup, and AI-aware content for visibility in AI Overviews and LLM answers.' },
  { q: 'Do you also run Google Ads (PPC) campaigns?',
    a: 'Yes. I set up and optimize Google Search and Display campaigns: keyword and ad-group structure, A/B testing of ads and landing pages, conversion tracking, and bid strategy. For a Shopify app, this cut the cost per install from $32 to $17 in 4 weeks.' },
  { q: 'How long does SEO take to show results?',
    a: 'It depends on the website and the competition, but meaningful movement usually builds over a few months. For Hatil, 90% of target keywords reached Google’s top 10 within 5 months; for Medeasy, organic traffic grew from ~2,000 to ~6,000 daily visitors in 9 months.' },
  { q: 'Where are you based, and do you work with international clients?',
    a: 'I’m based in Dhaka, Bangladesh, and work with clients across Bangladesh and internationally: 45+ projects in 6+ countries, including local-service businesses in the United States.' },
  { q: 'Which industries have you worked with?',
    a: 'Furniture and e-commerce (Hatil, ISHO), tech retail (Ryans Computers), fashion (Anzara), healthcare (Medeasy), SaaS and Shopify apps (Shopidevs), industrial services (Waterman BD), and local services such as contractors and cleaning companies.' },
  { q: 'Can you help my brand appear in Google’s AI Overviews and ChatGPT answers?',
    a: 'Yes. I optimize content and structured data for AI-driven search and LLM visibility. For Anzara, this earned multiple references in Google’s AI Overviews.' },
  { q: 'How do we start working together?',
    a: 'Email tanvirahmed.mt@gmail.com or call +8801730699144 with your website and goals. I’ll review where you stand and suggest the SEO and PPC plan that fits.' },
]

// The four projects whose own outcome line carries a start and an end figure; the big number is read off that line.
export type Lead = { id: number, tone: 'light' | 'ink' | 'orange', from: number, to: number, max: number, prefix?: string, suffix?: string, bars?: [string, string] }
export const leads: Lead[] = [
  { id: 9, tone: 'light', from: 2000, to: 6000, max: 6000, prefix: '~', bars: ['~2,000 a day', '~6,000 a day'] },
  { id: 1, tone: 'ink', from: 0, to: 90, max: 100, suffix: '%' },
  { id: 3, tone: 'orange', from: 4000, to: 9000, max: 9000, prefix: '~', bars: ['~4,000 a day', '~9,000 a day'] },
  { id: 10, tone: 'light', from: 0, to: 600, max: 600, prefix: '~', bars: ['0 a month', '~600 a month'] },
]

export const moreProjects = ['Multimedia Kingdom', 'Tavaas Clothing', 'Moriom Rent a Car', 'Ship International Hospital', 'Apple Gadgets']

// The three figures of the showreel, in the owner's wording.
export const reelFigures = [
  { value: '0 to 7,000', label: 'monthly organic traffic in 14 months' },
  { value: '$18,600', label: 'spent on PPC campaigns in one month' },
  { value: '$11,000', label: 'monthly salary saved by workflow automation' },
]

export const jobs: { role: string; company: string; period: string; location?: string; highlights: string[] }[] = [
  {
    role: 'Assistant Manager, Marketing', company: 'Alif Group',
    period: '2026 - Present', highlights: []
  },
  {
    role: 'Search Engine Marketing Team Lead & Key Account Manager', company: 'Bizcope',
    period: 'November 2022 - December 2026', location: 'Dhaka, Bangladesh',
    highlights: ['Led SEO strategy development & team motivation', 'On-page optimization, technical audits & mobile optimization', 'Ran & optimized Google Ads campaigns', 'Location-based SEO & Google Business Profile optimization', 'Content strategy for AI-based search & LLM visibility', 'Data analysis & insightful reporting for clients']
  },
  {
    role: 'Digital Marketing Executive', company: 'Britainn Digital',
    period: 'September 2021 - October 2022', location: 'Dhaka, Bangladesh',
    highlights: ['Setup & management of SEM, Display & Social campaigns', 'Analytics reporting & team collaboration', 'Market research on trends, audiences & competitors', 'Social media content creation & scheduling']
  }
]

export const edu = [
  { school: 'University of Greenwich, London', degree: 'BSc Hons in Computing', period: '2017 - 2021', result: '1st Class' },
  { school: 'Dhaka Imperial College', degree: 'H.S.C (Science)', period: '2016', result: 'GPA 5.00 (Dhaka Board)' },
  { school: 'Faizur Rahman Ideal Institute', degree: 'S.S.C (Science)', period: '2014', result: 'GPA 5.00 (Dhaka Board)' },
]

export const groups = [
  { label: 'Core Strengths', items: ['E-commerce SEO', 'Local SEO', 'Google Ads / PPC', 'Content Strategy', 'Technical SEO', 'AI/LLM Optimization'] },
  { label: 'Tools & Software', items: ['Semrush', 'Ahrefs', 'Surfer SEO', 'Screaming Frog', 'GSC & GA4', 'Majestic', 'RankMath', 'Yoast SEO', 'AI Tools & Chatbots', 'Google Suites'] },
  { label: 'Soft Skills', items: ['International Client Management', 'Team Leadership', 'Project Management', 'Problem Solving', 'Quick Learner', 'Critical Thinking'] },
]
