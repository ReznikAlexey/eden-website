import { siteConfig } from '~/constants/site'

function toAbsoluteUrl(path) {
  if (!path) return siteConfig.url
  if (path.startsWith('http')) return path
  return `${siteConfig.url}${path.startsWith('/') ? path : `/${path}`}`
}

export function usePageSeo(options = {}) {
  const route = useRoute()

  const title = computed(() => unref(options.title) ?? siteConfig.title)
  const description = computed(() => unref(options.description) ?? siteConfig.description)
  const image = computed(() => toAbsoluteUrl(unref(options.image) ?? siteConfig.ogImage))
  const url = computed(() => toAbsoluteUrl(unref(options.path) ?? route.path))

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/jpeg',
    ogUrl: url,
    ogType: options.type ?? 'website',
    ogSiteName: siteConfig.name,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
  })
}
