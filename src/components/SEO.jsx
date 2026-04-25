import { Helmet } from 'react-helmet-async'

export default function SEO({ title, description, image, url }) {
  const siteTitle = 'Slices – Pizzeria & Bar'
  const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle
  const defaultDesc = 'Authentische neapolitanische Pizza, handgemachte Pasta und italienische Gastfreundschaft. Slices – Pizzeria & Bar.'

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDesc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDesc} />
      {image && <meta property="og:image" content={image} />}
      {url && <meta property="og:url" content={url} />}
    </Helmet>
  )
}