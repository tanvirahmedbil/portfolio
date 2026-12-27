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

// Every section of the page is a question; the bar at the top lists them in this order.
// The ids are the ones the site has always used, so old links keep working.
export const questions = [
  { id: 'home', q: 'Who gets brands found on Google?' },
  { id: 'numbers', q: 'How much difference does it make?' },
  { id: 'portfolio', q: 'Which brands, exactly?' },
  { id: 'hire', q: 'What can I hire you for?' },
  { id: 'growth', q: 'Can I see the dashboards?' },
  { id: 'experience', q: 'Where did you learn this?' },
  { id: 'faq', q: 'What do people ask first?' },
  { id: 'contact', q: 'How do we start?' },
]

export const searches = ['furniture', 'Google Ads', 'local SEO', 'AI Overviews', 'product pages', 'leads']

// figure: the big answer in the panel (words: true sets it as a phrase). bars: before and after. types also feeds the search.
export type Project = {
  name: string, types: string, logo: string, w: number, h: number, dark?: boolean,
  result: string, figure: string, words?: boolean, bars?: [number, number], line: string,
  intro: string, did: string[], outcome: string[],
}

export const projects: Project[] = [
  { name: 'Medeasy Health', types: 'SEO', logo: medeasyLogo, w: 60, h: 59,
    result: '~2,000 to ~6,000 visitors a day', figure: '~6,000', bars: [2000, 6000], line: 'organic visitors a day, up from ~2,000, in 9 months',
    intro: 'Digital healthcare platform providing accessible medical services.',
    did: ['Comprehensive SEO growth strategy with technical optimization', 'High-intent keyword targeting and content optimization', 'Improved site structure and internal linking alignment'],
    outcome: ['Organic-driven sales grew nearly 4×', 'Established search as a major revenue channel'] },
  { name: 'ISHO Furniture', types: 'SEO', logo: ishoLogo, w: 500, h: 115,
    result: '~4,000 to ~9,000 visitors a day', figure: '~9,000', bars: [4000, 9000], line: 'organic visitors a day, up from ~4,000',
    intro: 'Premium furniture brand with strong e-commerce presence.',
    did: ['Long-term e-commerce SEO over a one-year period', 'Category and product page optimization with keyword expansion', 'Internal linking enhancements and commercial content alignment'],
    outcome: ['Sustained growth in high-value commercial keywords', 'Significantly strengthened organic visibility and revenue'] },
  { name: 'Hatil Bangladesh', types: 'SEO', logo: hatilLogo, w: 140, h: 41,
    result: '90% of keywords in the top 10', figure: '90%', line: 'of target keywords in Google’s top 10 within 5 months',
    intro: 'Leading furniture manufacturer in Bangladesh with nationwide presence.',
    did: ['Comprehensive e-commerce SEO audit and implementation', 'Technical SEO optimization for site speed and crawlability', 'Content strategy aligned with E-E-A-T principles'],
    outcome: ['Significant improvement in organic traffic and visibility', 'Enhanced user engagement metrics across the platform'] },
  { name: 'F&T Cleaning Services', types: 'SEO', logo: ftLogo, w: 300, h: 69,
    result: 'Zero to ~600 visitors a month', figure: '~600', bars: [0, 600], line: 'organic visitors a month, up from zero',
    intro: 'Local residential and commercial cleaning service in Pittsfield, MA.',
    did: ['Full website redesign with modern UX and SEO best practices', 'Local SEO with service-specific pages and location targeting', 'On-page optimization and keyword mapping for the Pittsfield area'],
    outcome: ['First-page rankings for all core local service keywords', 'Consistent local visibility and qualified inbound leads'] },
  { name: 'Shopidevs', types: 'PPC Google Ads', logo: shopiLogo, w: 1280, h: 282,
    result: '$32 to $17 cost per install', figure: '$17', bars: [32, 17], line: 'cost per install, down from $32, in 4 weeks',
    intro: 'Google Ads campaign for Shopify app installation conversions.',
    did: ['Google Ads campaign setup and optimization', 'A/B testing ad creatives and landing pages', 'Conversion tracking and bid strategy refinement'],
    outcome: ['47% improvement in cost efficiency', 'Consistent installation volume at lower acquisition cost'] },
  { name: 'Anzara', types: 'SEO', logo: anzaraLogo, w: 153, h: 53,
    result: 'Cited in AI Overviews', figure: 'Cited in AI Overviews', words: true, line: 'Multiple references earned in Google’s AI Overviews',
    intro: 'Premium fashion and lifestyle brand with e-commerce focus.',
    did: ['Local SEO and Google Business Profile optimization', 'AI-aware content optimization for LLM visibility', 'Schema markup and rich snippet implementation'],
    outcome: ['Improved local search rankings and map pack visibility', 'Enhanced brand presence in AI-driven search results'] },
  { name: 'Ryans Computers', types: 'SEO', logo: ryansLogo, w: 211, h: 47,
    result: '10,000+ product pages', figure: '10,000+', line: 'product pages in one e-commerce SEO strategy',
    intro: 'One of Bangladesh’s largest computer and IT product retailers.',
    did: ['E-commerce SEO strategy for 10,000+ product pages', 'Technical audit and mobile optimization', 'Local SEO implementation for multiple store locations'],
    outcome: ['Improved search rankings for competitive tech keywords', 'Increased organic traffic from local searches', 'Better visibility in Google Business Profile 3-pack'] },
  { name: 'Waterman BD', types: 'SEO PPC Google Ads', logo: watermanLogo, w: 240, h: 199,
    result: 'Lower cost per lead', figure: 'Lower cost per lead', words: true, line: 'Reduced through refined audience targeting',
    intro: 'Industrial water solutions provider with service focus across Bangladesh.',
    did: ['Combined SEO and PPC growth strategy development', 'Technical SEO audit and on-page content optimization', 'Segmented PPC campaigns by service category'],
    outcome: ['Organic visibility improved for high-value service queries', 'PPC delivered quality traffic with strong lead generation'] },
  { name: 'AC Wood Contracting', types: 'SEO PPC', logo: acwoodLogo, w: 768, h: 260, dark: true,
    result: 'Lower cost per acquisition', figure: 'Lower cost per acquisition', words: true, line: 'Through continuous PPC optimization',
    intro: 'Berkshire County’s top general contractor specializing in custom builds and renovations.',
    did: ['Local SEO with service and location page development', 'Geo-targeted Google Ads for Berkshire County’s key service areas', 'Strategic bid schedules and ad extensions implementation'],
    outcome: ['Local organic rankings improved for targeted service terms', 'Increased qualified leads from paid campaigns'] },
  { name: 'Acts Asset Ltd', types: 'PPC Google Ads', logo: actsLogo, w: 294, h: 151, dark: true,
    result: 'Click rate above benchmark', figure: 'Click rate above benchmark', words: true, line: 'Increased paid search visibility with higher CTR than benchmarks',
    intro: 'Performance marketing and digital asset management partner.',
    did: ['Built multi-channel PPC campaigns on Google Search and Display', 'Optimized keyword targeting and structured ad groups', 'Competitor analysis and conversion tracking optimization'],
    outcome: ['Lowered average CPC through bid optimization', 'Boosted conversions and improved lead quality from PPC traffic'] },
]

export const services = [
  { name: 'E-commerce SEO', text: 'Category and product pages, on stores with 10,000+ of them.' },
  { name: 'Local SEO', text: 'Service pages, location pages and Google Business Profile.' },
  { name: 'Google Ads and PPC', text: 'Search and Display campaigns, tracking and bid strategy.' },
  { name: 'Content strategy', text: 'Content aligned with E-E-A-T and the keywords worth winning.' },
  { name: 'Technical SEO', text: 'Audits, site speed, crawlability and schema markup.' },
  { name: 'AI and LLM search', text: 'Content that earns references in AI Overviews.' },
]

export const tools = ['Semrush', 'Ahrefs', 'Surfer SEO', 'Screaming Frog', 'GSC and GA4', 'Majestic', 'RankMath', 'Yoast SEO', 'AI tools and chatbots', 'Google Suites']

export const snapshots = [
  { img: growthOrganicSearch, w: 1920, h: 991, figure: '40,926', text: 'organic sessions on 14 March 2025, after long-term SEO', alt: 'Google Analytics showing organic search growth from under 20K to over 40K sessions a day' },
  { img: growthClicks, w: 1920, h: 965, figure: '$0.06', text: 'average cost per click, across 57.1K clicks', alt: 'Google Ads overview showing 57.1K clicks and 2.99K conversions at $0.06 average CPC' },
  { img: growthShiphospital, w: 1729, h: 832, figure: '672%', text: 'more users in a month, with 587% more sessions', alt: 'GA4 showing 672% user growth and 587% session growth' },
  { img: growthCampaigns, w: 1920, h: 839, figure: '3.73K', text: 'conversions from 46.4K clicks', alt: 'Google Ads campaigns showing 46.4K clicks and 3.73K conversions' },
  { img: growthCtr, w: 936, h: 331, figure: '21.23%', text: 'conversion rate, on a 7.91% click rate', alt: 'Google Ads showing 7.91% CTR, $7.14 CPC and 21.23% conversion rate' },
  { img: growthOrganic90, w: 1920, h: 879, figure: '7,000+', text: 'organic sessions a day, steady for 90 days', alt: 'Organic traffic analysis showing consistent 7,000+ daily sessions' },
  { img: growthRoas, w: 1423, h: 596, figure: '130%', text: 'return on $47K of ad spend', alt: 'Google Ads showing $47K spend, 1.38K conversions and 130% ROAS' },
  { img: growthItin, w: 1920, h: 908, figure: '1.97K', text: 'conversions from 21.2K clicks', alt: 'Google Ads dashboard showing 21.2K clicks, $31.7K cost and 1.97K conversions' },
  { img: growthCpi, w: 1027, h: 629, figure: '$40 to $25', text: 'cost per install, before and after', alt: 'Conversion data showing cost per install improvement from $40 to $25' },
  { img: growthWaterman, w: 1920, h: 888, figure: '10 months', text: 'of organic traffic growth for Waterman BD', alt: 'GA4 showing organic traffic growth over time for Waterman BD' },
  { img: growthAuction, w: 1020, h: 786, figure: 'In front', text: 'the leading impression share in the auction', alt: 'Google Ads auction insights showing leading impression share' },
]

// The timeline runs from January 2014 to December 2026: one column per month, 1 to 157. bar and text are column spans.
export type Stint = { title: string, when: string, bar: string, text: string, kind?: 'now' | 'study' | 'school', id?: string }
export const stints: Stint[] = [
  { title: 'Assistant Manager, Marketing, Alif Group', when: '2026 to present', text: '1/150', bar: '156/157', kind: 'now' },
  { title: 'Search Engine Marketing Team Lead and Key Account Manager, Bizcope', when: 'November 2022 to December 2026, Dhaka', text: '1/107', bar: '107/157' },
  { title: 'Digital Marketing Executive, Britainn Digital', when: 'September 2021 to October 2022, Dhaka', text: '1/93', bar: '93/107' },
  { title: 'BSc Hons in Computing, University of Greenwich, London', when: '2017 to 2021, 1st Class', text: '93/157', bar: '37/93', kind: 'study', id: 'education' },
  { title: 'H.S.C. (Science), Dhaka Imperial College', when: '2016, GPA 5.00 (Dhaka Board)', text: '37/157', bar: '25/37', kind: 'school' },
  { title: 'S.S.C. (Science), Faizur Rahman Ideal Institute', when: '2014, GPA 5.00 (Dhaka Board)', text: '13/157', bar: '1/13', kind: 'school' },
]

export const duties = [
  { title: 'What I did at Bizcope', items: ['Led SEO strategy and the team behind it', 'Ran and optimized Google Ads campaigns', 'Ran technical audits, on-page and mobile optimization', 'Improved local SEO and Google Business Profiles', 'Planned content for AI search and LLM visibility', 'Analyzed the data and reported to clients'] },
  { title: 'What I did at Britainn Digital', items: ['Set up and managed SEM, Display and Social campaigns', 'Reported on analytics with the team', 'Researched trends, audiences and competitors', 'Created and scheduled social content'] },
]

// Kept in one place: rendered as the visible FAQ and as FAQPage structured data, so the two never drift apart.
export const faqs = [
  { q: 'How long does SEO take to show results?',
    a: 'It depends on the website and the competition, but meaningful movement usually builds over a few months. For Hatil, 90% of target keywords reached Google’s top 10 within 5 months; for Medeasy, organic traffic grew from ~2,000 to ~6,000 daily visitors in 9 months.' },
  { q: 'Can you get my brand into AI Overviews and ChatGPT?',
    a: 'Yes. I optimize content and structured data for AI-driven search and LLM visibility. For Anzara, this earned multiple references in Google’s AI Overviews.' },
  { q: 'Do you also run Google Ads (PPC) campaigns?',
    a: 'Yes. I set up and optimize Google Search and Display campaigns: keyword and ad-group structure, A/B testing of ads and landing pages, conversion tracking, and bid strategy. For a Shopify app, this cut the cost per install from $32 to $17 in 4 weeks.' },
  { q: 'What SEO services do you offer?',
    a: 'End-to-end SEO: technical audits and site-speed fixes, e-commerce SEO for category and product pages, local SEO and Google Business Profile optimization, content strategy aligned with E-E-A-T, schema markup, and AI-aware content for visibility in AI Overviews and LLM answers.' },
  { q: 'Do you work with international clients?',
    a: 'I’m based in Dhaka, Bangladesh, and work with clients across Bangladesh and internationally: 45+ projects in 6+ countries, including local-service businesses in the United States.' },
  { q: 'Which industries have you worked with?',
    a: 'Furniture and e-commerce (Hatil, ISHO), tech retail (Ryans Computers), fashion (Anzara), healthcare (Medeasy), SaaS and Shopify apps (Shopidevs), industrial services (Waterman BD), and local services such as contractors and cleaning companies.' },
  { q: 'How do we start working together?',
    a: 'Email tanvirahmed.mt@gmail.com or call +8801730699144 with your website and goals. I’ll review where you stand and suggest the SEO and PPC plan that fits.' },
]
