import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {

  const path = request.nextUrl.pathname
  
  // pages only for logged-OUT users (login/signup)
  const isAuthPath = path === '/login' || path === '/signup' || path === '/verifyemail'
  
  // pages only for logged-IN users
 const isProtectedPath = path === '/profile' || path === '/dashboard' || path === '/list-item'

  const token = request.cookies.get('token')?.value || ''

  // logged in + trying to access login/signup → go to profile
  if (isAuthPath && token) {
    return NextResponse.redirect(new URL('/profile', request.nextUrl))
  }

  // NOT logged in + trying to access profile → go to login
  if (isProtectedPath && !token) {
    return NextResponse.redirect(new URL('/login', request.nextUrl))
  }

}

export const config = {
  matcher: [
    '/profile',
    '/dashboard',
    '/list-item',
    '/login',
    '/signup',
    '/verifyemail'
  ]
}