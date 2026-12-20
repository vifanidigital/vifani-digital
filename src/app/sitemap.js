export default function sitemap() {
  const baseUrl = 'https://vercel.app';
  const lastModified = new Date('2026-12-20');

  return [
    { url: baseUrl, lastModified },
    { url: `${baseUrl}/huduma`, lastModified },
    { url: `${baseUrl}/miradi`, lastModified },
    { url: `${baseUrl}/kuhusu`, lastModified },
    { url: `${baseUrl}/mawasiliano`, lastModified },
    { url: `${baseUrl}/privacy`, lastModified },
    { url: `${baseUrl}/terms`, lastModified },
  ];
}
