import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { ROLE } from '@/shared/constants'

export function middleware(request: NextRequest) {  
  const headers = new Headers(request.headers)
  headers.set("x-current-path", request.nextUrl.pathname)

  const role = request.cookies.get('role')
  if (request.nextUrl.pathname.includes('profile')) {
    if (role?.value !== ROLE.CLIENT && role?.value !== ROLE.EXPERT) {
      return NextResponse.redirect(new URL('/login', request.url))
    } 
  }

  return NextResponse.next({ headers })
}

export const config = {
  matcher: [
    // match all routes except static files and APIs
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};