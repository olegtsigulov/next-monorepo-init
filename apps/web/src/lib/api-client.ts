/**
 * Get the base URL for API calls.
 * - Client-side: uses window.location.origin for same-origin requests
 * - Server-side: uses NEXT_PUBLIC_API_URL from environment
 * - Fallback: empty string for relative URLs in development
 */
const getApiBaseUrl = (): string => {
  // Client-side: use current origin
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  
  // Server-side: use environment variable or empty string for relative URLs
  return process.env.NEXT_PUBLIC_API_URL || "";
};

const apiBaseUrl = getApiBaseUrl();

/**
 * Performs API calls against the backend with optional auth token.
 * Works both client-side and server-side (SSR)
 */
export const apiClient = async <T>(
  input: string,
  init?: RequestInit & { token?: string }
): Promise<T> => {
  const { token, ...requestInit } = init ?? {};
  const response = await fetch(`${apiBaseUrl}${input}`, {
    ...requestInit,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(requestInit.headers ?? {}),
    },
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
};
