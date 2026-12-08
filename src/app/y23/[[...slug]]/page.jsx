import { notFound } from 'next/navigation'
import PortalMount from '../PortalMount'

// Every /y23/... address is handled by the portal's own router (src/years/y23/portal/app/routes.jsx).
// The old admin addresses (/y23/4-2/Admin/...) are gone: they get the normal 404, not a redirect.
export default async function PortalRoutePage({ params }) {
  const { slug = [] } = await params
  if (/^admin$/i.test(slug[1] || '')) notFound()
  return <PortalMount />
}
