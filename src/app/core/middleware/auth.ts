import { NextRequest, NextResponse } from "next/server";

export async function authMiddleware(request: NextRequest) {
    const session = request.cookies.get('clb-session')?.value;

    const authRoutes = ['/signin'];
    const protectedRoutes = ['/dashboard']

    const {nextUrl} = request;
    const hostName = request.nextUrl.hostname;
    const nextResponse = NextResponse.next();

    const isAuthRoute = authRoutes.includes(nextUrl.pathname);
    const isProtectedRoute = protectedRoutes.some(route => nextUrl.pathname.startsWith(route));

    if (!session) {
        if (isProtectedRoute) {
            const callbackUrl = encodeURIComponent(nextUrl.pathname);
            return NextResponse.redirect()
        }
    }


}