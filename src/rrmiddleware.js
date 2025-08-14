import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;

  const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/register');

  const token = request.cookies.get('token')?.value;

  console.log('Token from cookies:', token);
  console.log('jwt secret:', process.env.JWT_SECRET);

  let isValidToken = false;

  if (token) {
    try {
      jwt.verify(token, process.env.JWT_SECRET);
      isValidToken = true;
      console.log('Token is valid');
    } catch (error) {
      isValidToken = false;
      console.log('Token is invalid');
    }
  }

  console.log('Is valid token:', isValidToken);

  if (!isValidToken && !isAuthPage) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (isValidToken && isAuthPage) {
    return NextResponse.redirect(new URL('/product', request.url));
  }

  if (pathname === '/') {
    return NextResponse.redirect(new URL('/product', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/',
    '/login',
    '/register',
    '/category/:path*',
    '/product/:path*',
    '/stock/:path*',
   ],
}