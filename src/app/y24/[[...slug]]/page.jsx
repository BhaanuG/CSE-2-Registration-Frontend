import PortalMount from '../PortalMount'

// The page is the same for everyone (data comes from the API), so it is served ready-made from the nearest location.
// Every /y24/... address is handled by the portal's own router (src/years/y24/portal/app/routes.jsx).
export const dynamic = 'force-static'
export const generateStaticParams = () => [{ slug: ['3-2', 'GBS.php'] }]

export default function PortalRoutePage() {
  return <PortalMount />
}
