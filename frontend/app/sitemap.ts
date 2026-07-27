import { MetadataRoute } from 'next'
import { destinations } from '@/content/destinations'
import { venues } from '@/content/venues'
import { vendors } from '@/content/vendors'
import { blogPosts } from '@/content/blog'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://manakathaevents.com'

  // Static routes
  const staticRoutes = [
    '',
    '/destinations',
    '/venues',
    '/wedding-styles',
    '/vendors',
    '/services',
    '/blog',
    '/about',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  // Dynamic routes
  const destinationRoutes = destinations.map((dest) => ({
    url: `${baseUrl}/destinations/${dest.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const venueRoutes = venues.map((venue) => ({
    url: `${baseUrl}/venues/${venue.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const vendorRoutes = vendors.map((vendor) => ({
    url: `${baseUrl}/vendors/${vendor.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...destinationRoutes, ...venueRoutes, ...vendorRoutes, ...blogRoutes]
}
