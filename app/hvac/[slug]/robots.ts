import { MetadataRoute } from 'next'
import { getBusinessBySlug } from '@/lib/supabase'

export default async function robots({
  params,
}: {
  params: { slug: string }
}): Promise<MetadataRoute.Robots> {
  const business = await getBusinessBySlug(params.slug)

  if (!business || business.status === 'preview') {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    }
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
  }
}
