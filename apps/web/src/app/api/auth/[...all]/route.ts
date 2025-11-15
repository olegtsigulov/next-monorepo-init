import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

/**
 * Better Auth API route handler for Next.js.
 * Handles all authentication routes: /api/auth/*
 */
export const { GET, POST } = toNextJsHandler(auth);
