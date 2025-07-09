import { UserSession } from "@/app/_types/auth.types";
import { decryptSession } from "@/app/utils/session";
import { NextRequest, NextResponse } from "next/server";

export async function authMiddleware(request: NextRequest) {
    const session = request.cookies.get('clb-session')?.value;

    const authRoutes = ['/signin'];
    const protectedRoutes = ['/dashboard']

  const signinRoute = request.nextUrl.clone();

    const {nextUrl} = request;
    const nextResponse = NextResponse.next();

    const isAuthRoute = authRoutes.includes(nextUrl.pathname);
    const isProtectedRoute = protectedRoutes.some(route => nextUrl.pathname.startsWith(route));

    if (!session) {
        if (isProtectedRoute) {
            const callbackUrl = encodeURIComponent(nextUrl.pathname);
          
            signinRoute.pathname = '/signin';
            return NextResponse.redirect(`${signinRoute}?callbackUrl=${callbackUrl}`);
        } else {
            return nextResponse;
        }
    }

    try {

        const parsed = await decryptSession(session) as unknown as UserSession;
        const now = Date.now();
        const accessExpired = parsed.exp < now;
        const refreshExpired = parsed.sessionExpiry < now;

        console.log(accessExpired, refreshExpired);


        if (!accessExpired && !refreshExpired && isAuthRoute) {
            const dashboardRoute = request.nextUrl.clone();
            dashboardRoute.pathname = '/dashboard/courses';
            return NextResponse.redirect(dashboardRoute);
        }



    } catch {
        return NextResponse.redirect(`${signinRoute}`);
    }

    return nextResponse;


}