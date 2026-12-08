import { notFound } from 'next/navigation'
import PortalMount from '../PortalMount'

// The page is the same for everyone (data comes from the API), so it is served ready-made from the nearest location.
// Every /y24/... address is handled by the portal's own router (src/years/y24/portal/app/routes.jsx).
// The old admin addresses (/y24/3-2/Admin/...) are gone: they get the normal 404, not a redirect.
export const dynamic = 'force-static'
export const generateStaticParams = () => [{ slug: ['3-2', 'GBS.php'] }]

export default async function PortalRoutePage({ params }) {
  const { slug = [] } = await params
  if (/^admin$/i.test(slug[1] || '')) notFound()
  return <PortalMount />
}
