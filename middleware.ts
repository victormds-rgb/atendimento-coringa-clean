import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createServerClient } from '@supabase/auth-helpers-nextjs'
import type { Database } from '@/lib/database.types'
import type { CookieMethodsServer } from '@supabase/auth-helpers-nextjs'

const protectedRoutes = [
  '/dashboard',
  '/conversations',
  '/patients',
  '/schedule',
  '/ai-metrics',
  '/settings',
]

const authRoutes = ['/login', '/register', '/forgot-password']

const getAllCookies = (req: NextRequest) => {
  return req.cookies.getAll().map((cookie) => ({ name: cookie.name, value: cookie.value }))
}

const setAllCookies = (res: NextResponse, cookies: { name: string; value: string; options: Record<string, unknown> }[]) => {
  cookies.forEach((cookie) => {
    res.cookies.set(cookie.name, cookie.value, cookie.options as any)
  })
}

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return res
  }

  const supabase = createServerClient<Database>(
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll: () => getAllCookies(req),
        setAll: (cookies) => setAllCookies(res, cookies),
      },
    },
  )

  const {
    data: { session },
  } = await supabase.auth.getSession()
  const pathname = req.nextUrl.pathname

  if (protectedRoutes.some((route) => pathname === route || pathname.startsWith(`${route}/`))) {
    if (!session) {
      const redirectUrl = req.nextUrl.clone()
      redirectUrl.pathname = '/login'
      redirectUrl.searchParams.set('redirectedFrom', pathname)
      return NextResponse.redirect(redirectUrl)
    }
  }

  if (session && authRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL('/dashboard', req.url))
  }

  return res
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/conversations/:path*',
    '/patients/:path*',
    '/schedule/:path*',
    '/ai-metrics/:path*',
    '/settings/:path*',
    '/login',
    '/register',
    '/forgot-password',
    '/dashboard',
  ],
}
