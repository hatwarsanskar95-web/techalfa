import { NextResponse, NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const allCookies = request.cookies.getAll();
  
  // Create a response that redirects to the home page (landing page)
  const response = NextResponse.redirect(new URL('/', request.url));
  
  // Clear all relevant auth cookies we can find
  allCookies.forEach((cookie: { name: string, value: string }) => {
    if (cookie.name.includes('insforge') || cookie.name.includes('auth') || cookie.name.includes('session') || cookie.name.includes('token')) {
      response.cookies.delete(cookie.name);
    }
  });

  return response;
}
