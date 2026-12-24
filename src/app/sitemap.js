export default function sitemap() {
  const baseUrl = 'https://vifanidigital.com';
  const lastModified = new Date();

  const routes = [
    { path: '', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/huduma', changeFrequency: 'weekly', priority: 0.95 },
    { path: '/miradi', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/kuhusu', changeFrequency: 'monthly', priority: 0.85 },
    { path: '/mawasiliano', changeFrequency: 'monthly', priority: 0.85 },
    { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    images: [`${baseUrl}/logo.png`],
  }));
}
