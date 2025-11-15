import { createAuthClient } from "better-auth/react";
import { config } from "@performo/config";

/**
 * Better Auth client for frontend.
 * Provides methods for sign-in, sign-up, sign-out, and session management.
 * 
 * On client-side: automatically uses window.location.origin when baseURL is undefined
 * On server-side (SSR): uses NEXT_PUBLIC_API_URL from @performo/config
 */
export const authClient = createAuthClient({
  baseURL: config.app.baseUrl,
});

export const { signIn, signUp, signOut, useSession } = authClient;
