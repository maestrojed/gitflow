// Central switches for monetization and integrations.
// Flip these on as accounts are approved; nothing else needs to change.
export const site = {
  name: 'GitFlow',
  tagline: 'Git workflows, explained.',
  url: 'https://gitflow.com',

  ads: {
    // 'carbon' | 'ethicalads' | 'none'
    provider: 'none' as 'carbon' | 'ethicalads' | 'none',
    carbonServe: '',      // e.g. 'CWYD...' from Carbon dashboard
    carbonPlacement: 'gitflowcom',
    ethicalAdsPublisher: '', // e.g. 'gitflow'
  },

  // A single direct sponsor shown site-wide. Leave null for a "Sponsor this site" house ad.
  sponsor: null as null | { name: string; url: string; blurb: string; logo?: string },

  newsletter: {
    // Form POST target, e.g. 'https://buttondown.com/api/emails/embed-subscribe/gitflow'
    action: '',
  },

  // Google Tag Manager container. It already fires the GA4 tag (G-6Y26QR4F0H),
  // so do NOT also add gtag.js for that ID here, or every pageview is counted twice.
  googleTagManagerId: 'GTM-MHQPPRBP',

  // Privacy-friendly analytics, e.g. Plausible: 'gitflow.com'
  plausibleDomain: '',
};
