export const dynamic = 'force-static';

export default async function sitemap() {
  const baseUrl = 'https://quran-app-pk.vercel.app';

  // Get current date
  const now = new Date();

  // All 114 Surah URLs
  const surahs = [];
  for (let i = 1; i <= 114; i++) {
    surahs.push({
      url: `${baseUrl}/surah/${i}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  }

  // All 30 Parah URLs
  const parahs = [];
  for (let i = 1; i <= 30; i++) {
    parahs.push({
      url: `${baseUrl}/parah/${i}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }

  // All 99 Names URLs
  const names = [];
  for (let i = 1; i <= 99; i++) {
    names.push({
      url: `${baseUrl}/name/${i}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.6,
    });
  }

  return [
    // Main pages
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/surahs`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/parahs`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/names`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/translation`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tasbeeh`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/qibla`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/makki`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/madani`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/sajjda`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    // All 114 Surahs
    ...surahs,
    // All 30 Parahs
    ...parahs,
    // All 99 Names
    ...names,
  ];
}