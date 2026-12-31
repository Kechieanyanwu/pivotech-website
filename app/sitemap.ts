import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://pivotech.io',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://pivotech.io/work-with-us',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://pivotech.io/home-assistant',
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://pivotech.io/about',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://pivotech.io/submit',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]
}
