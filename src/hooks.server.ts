import { redirect } from "@sveltejs/kit"
import type { Handle } from "@sveltejs/kit/hooks"

const REDIRECTS: Record<string, string> = {
  "/about": "/#about",
  "/project": "/#projects",
  "/projects": "/#projects",
  "/support": "/#support"
}

const securityHeaders = {
  "Content-Security-Policy": "upgrade-insecure-requests",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000;",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-Xss-Protection": "1; mode=block"
}

export const handle: Handle = async ({ event, resolve }) => {
  const to = REDIRECTS[event.url.pathname.replace(/\/$/, "")]
  if (to) redirect(301, to)

  const response = await resolve(event)
  Object.entries(securityHeaders).forEach(([name, value]) => {
    response.headers.set(name, value)
  })

  if (event.route.id === "/[...notfound]") {
    return new Response(response.body, { status: 404, headers: response.headers })
  }
  return response
}
