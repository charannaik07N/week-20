import { NextResponse } from 'next/server';

export async function updateSession(request) {
  try {
    const supabaseResponse = NextResponse.next({ request });
    const path = request.nextUrl.pathname;
    const isAdminRoute = path.startsWith('/admin');
    const isClientRoute = path.startsWith('/client');
    const isProtectedRoute = isAdminRoute || isClientRoute || path.startsWith('/settings') || path.startsWith('/profile');

    // Check auth session cookie
    const authCookie = request.cookies.get('vaultpay_session')?.value;
    let userRole = null;
    let isAuthenticated = false;

    if (authCookie) {
      try {
        // Browsers may URL-encode cookie values
        const decoded = decodeURIComponent(authCookie);
        const parsed = JSON.parse(decoded);
        isAuthenticated = true;
        userRole = parsed.role;
      } catch {
        try {
          const parsed = JSON.parse(authCookie);
          isAuthenticated = true;
          userRole = parsed.role;
        } catch {
          isAuthenticated = false;
        }
      }
    }

    // Development mode: auto-authenticate for demo/testing
    if (!isAuthenticated && process.env.NODE_ENV === 'development') {
      isAuthenticated = true;
      userRole = isClientRoute ? 'client' : 'admin';
    }

    // Unauthenticated user trying to access protected route
    if (!isAuthenticated && isProtectedRoute) {
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      return NextResponse.redirect(url);
    }

    // RBAC Enforcement: Client role trying to access /admin/* -> Redirect to /403
    if (isAuthenticated && isAdminRoute && userRole !== 'admin') {
      const url = request.nextUrl.clone();
      url.pathname = '/403';
      return NextResponse.redirect(url);
    }

    return supabaseResponse;
  } catch (err) {
    // Catch-all safety: never crash middleware
    console.error('Middleware error (handled):', err?.message);
    return NextResponse.next();
  }
}
