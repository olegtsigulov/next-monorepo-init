/**
 * Shared URLs used across frontend and backend clients.
 */
export const API_ROUTES = {
  health: "/api/health",
  auth: {
    login: "/api/auth/login",
    register: "/api/auth/register",
    refresh: "/api/auth/refresh",
    logout: "/api/auth/logout",
  },
} as const;
