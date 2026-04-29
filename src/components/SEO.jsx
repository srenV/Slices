import { Helmet } from 'react-helmet-async'

export default function SEO({ title, description, image, url, type = 'website' }) {
  const siteTitle = 'Slices – Pizzeria & Bar'
  const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle
  const defaultDesc = 'Authentische neapolitanische Pizza, handgemachte Pasta und italienische Gastfreundschaft. Slices – Pizzeria & Bar.'
  const defaultImage = image || '/og-image.jpg'
  const siteUrl = url || 'https://slices.de'

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDesc} />
      <link rel="canonical" href={siteUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDesc} />
      <meta property="og:image" content={defaultImage} />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:locale" content="de_DE" />
      <meta property="og:site_name" content={siteTitle} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description || defaultDesc} />
      <meta name="twitter:image" content={defaultImage} />

      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Restaurant',
        name: 'Slices – Pizzeria & Bar',
        description: description || defaultDesc,
        image: defaultImage,
        url: siteUrl,
        telephone: '+49 30 1234 5678',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Musterstraße 42',
          addressLocality: 'Berlin',
          postalCode: '10115',
          addressCountry: 'DE',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 52.5200,
          longitude: 13.4050,
        },
        openingHoursSpecification: [
          { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '11:30', closes: '22:00' },
          { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '12:00', closes: '23:00' },
          { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '12:00', closes: '21:00' },
        ],
        servesCuisine: ['Italian', 'Pizza'],
        priceRange: '€€',
      })}</script>
    </Helmet>
  )
}
