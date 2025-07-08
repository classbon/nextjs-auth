import { NextRequest, NextResponse } from "next/server";
import { authMiddleware } from "./app/core/middleware/auth";

export function middleware(request: NextRequest) {
   return authMiddleware(request);
}

// export const config = {
//     matcher: '/'
// }