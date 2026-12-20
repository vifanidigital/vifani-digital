export default function robots() {
  const domain = ['vifani-digital', 'vercel', 'app'].join('.');

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `https://${domain}/sitemap.xml`,
  };
}
