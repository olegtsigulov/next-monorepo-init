import { createAuthClient } from "better-auth/react";

/**
 * Get the base URL for Better Auth client.
 * - Client-side: uses window.location.origin for same-origin requests
 * - Server-side: uses NEXT_PUBLIC_API_URL from environment
 * - Fallback: http://localhost:3000 for development
 */
const getBaseURL = (): string => {
  // Client-side: use current origin
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  
  // Server-side: use environment variable
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL;
  }
  
  // Development fallback
  return "http://localhost:3000";
};

/**
 * Better Auth client for frontend.
 * Provides methods for sign-in, sign-up, sign-out, and session management.
 * Works both client-side and server-side (SSR)
 */
export const authClient = createAuthClient({
  baseURL: getBaseURL(),
});

export const { signIn, signUp, signOut, useSession } = authClient;
