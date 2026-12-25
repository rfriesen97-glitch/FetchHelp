import { withAuth } from "next-auth/middleware"

export default withAuth(
  function middleware(req) {
    // Add any additional middleware logic here
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Define protected routes
        const protectedPaths = ['/dashboard', '/jobs/post', '/profile', '/settings', '/my-bids', '/messages']
        const isProtectedPath = protectedPaths.some(path => req.nextUrl.pathname.startsWith(path))
        
        // Allow access to protected paths only if user is authenticated
        if (isProtectedPath) {
          return !!token
        }
        
        // Allow access to all other paths
        return true
      },
    },
  }
)

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api|_next/static|_next/image|favicon.ico|public).*)",
  ],
}