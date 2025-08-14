import jwt from 'jsonwebtoken';

export function middleware(request) {
  const authHeader = request.headers.get('Authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return new Response('Unauthorized', { status: 401 });
  }

  const token = authHeader.split(' ')[1];

  try {
    jwt.verify(token, process.env.JWT_SECRET);

    return NextResponse.next();
  } catch (error) {
    return new Response('Unauthorized', { status: 401 });
  }
}

export const config = {
  matcher: ['/api/users', '/api/categories/:path*', '/api/products/:path*', '/api/stocks/:path*'],
}