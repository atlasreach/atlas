import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname, host } = request.nextUrl
  
  const hostname = host.split(':')[0]
  
  const parts = hostname.split('.')
  
  if (parts.length >= 3 && !hostname.includes('localhost') && !hostname.match(/^\d+\.\d+\.\d+\.\d+$/)) {
    const subdomain = parts[0]
    
    if (subdomain && subdomain !== 'www' && subdomain !== 'atlasgrowth') {
      const url = request.nextUrl.clone()
      url.pathname = `/hvac/${subdomain}`
      return NextResponse.rewrite(url)
    }
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|api/).*)',
  ],
}
