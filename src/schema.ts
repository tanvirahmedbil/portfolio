// Structured data for search engines, built from the same data the page shows so the two never drift apart.
// scripts/prerender.mjs writes it into the head; the FAQ adds its own FAQPage block beside its questions.
import { services } from './data'
import { EMAIL, PHONE, PROFILES, SITE } from './site'

const id = (name: string) => ({ '@id': `${SITE}#${name}` })
const TITLE = 'Md. Tanvir Ahmed | SEO & PPC Specialist'

export const schema = (modified: string) => ({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', ...id('website'), url: SITE, name: 'Md. Tanvir Ahmed', alternateName: 'Tanvir Ahmed', inLanguage: 'en', publisher: id('person') },
    {
      '@type': 'ProfilePage', ...id('webpage'), url: SITE, name: TITLE, inLanguage: 'en', dateModified: `${modified}T00:00:00+06:00`,
      description: 'SEO and Google Ads/PPC specialist in Dhaka with 5+ years of experience in e-commerce SEO, local SEO and performance marketing.',
      isPartOf: id('website'), primaryImageOfPage: id('portrait'), mainEntity: id('person'), hasPart: id('faqpage'),
    },
    { '@type': 'ImageObject', ...id('portrait'), url: `${SITE}tanvir-ahmed.jpg`, contentUrl: `${SITE}tanvir-ahmed.jpg`, width: 600, height: 750, caption: 'Md. Tanvir Ahmed' },
    {
      '@type': 'Person', ...id('person'), name: 'Md. Tanvir Ahmed', alternateName: 'Tanvir Ahmed', url: SITE, image: id('portrait'), mainEntityOfPage: id('webpage'),
      jobTitle: ['SEO and Google Ads/PPC Specialist', 'Assistant Manager, Marketing'],
      description: 'SEO and Google Ads/PPC specialist in Dhaka, Bangladesh, with 45+ projects in 6+ countries.',
      email: EMAIL, telephone: PHONE,
      address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
      worksFor: { '@type': 'Organization', name: 'Alif Group' },
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'University of Greenwich' },
        { '@type': 'EducationalOrganization', name: 'Dhaka Imperial College' },
        { '@type': 'EducationalOrganization', name: 'Faizur Rahman Ideal Institute' },
      ],
      hasCredential: {
        '@type': 'EducationalOccupationalCredential', name: 'BSc Hons in Computing', credentialCategory: 'degree',
        recognizedBy: { '@type': 'CollegeOrUniversity', name: 'University of Greenwich' },
      },
      knowsAbout: ['Search engine optimization', 'E-commerce SEO', 'Local SEO', 'Technical SEO', 'Google Ads', 'Pay-per-click advertising', 'Content strategy', 'AI and LLM search optimization', 'Google Business Profile'],
      sameAs: PROFILES.map(p => p.href),
      makesOffer: services.map(s => ({
        '@type': 'Offer', areaServed: [{ '@type': 'Country', name: 'Bangladesh' }, 'Worldwide'],
        itemOffered: { '@type': 'Service', name: s.name, serviceType: s.name, description: s.text, provider: id('person') },
      })),
    },
  ],
})
