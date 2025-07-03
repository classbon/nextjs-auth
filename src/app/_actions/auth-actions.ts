'use server';
import { cookies, headers } from "next/headers";
import { SignInModel } from "../(auth)/_types/auth.types";
import { JWT, UserResponse, UserSession } from "../_types/auth.types";
import { jwtDecode } from "jwt-decode";
import { decryptSession, encryptSession } from "../utils/session";

export async function signInAction(model: SignInModel) {
    const headersList = headers();
    const userAgent = (await headersList).get('user-agent');
    try {
        const response = await fetch(`https://general-api.classbon.com/api/identity/signin`, {
            method: 'POST',
            body: JSON.stringify({ ...model, userAgent }),
            headers: {
                'Content-Type': 'application/json'
            }
        });
        if (response.ok) {
            const user = await response.json();
            await SetAuthCookieAction(user);
            return { isSuccess: true, response: user }
        }
    } catch(err) {
        console.log(err);
        return { isSuccess: false }
    }
}

export async function SetAuthCookieAction(user: UserResponse) {
    const decoded = jwtDecode<JWT>(user.accessToken);

    const session: UserSession = {
        username: decoded.username,
        fullName: decoded.fullName,
        pic: decoded.pic,
        exp: decoded.exp * 1000,
        accessToken: user.accessToken,
        sessionId: user.sessionId,
        sessionExpiry: user.sessionExpiry
    };

    const cookieStore = await cookies();
    const encryptedSession = await encryptSession(session);
    const decryptedSession = await decryptSession(encryptedSession);
    console.log(decryptedSession);
    cookieStore.set('clb-session', encryptedSession, {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        path: '/'
    });

}
