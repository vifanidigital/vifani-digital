export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
      {
        userAgent: ['GPTBot', 'ChatGPT-User', 'Google-Extended', 'PerplexityBot', 'ClaudeBot'],
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://vifanidigital.com',
    host: 'https://vifanidigital.com',
  };
}