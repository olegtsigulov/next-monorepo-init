import { z } from "zod";

/**
 * User schema shared between backend and frontend.
 */
export const userSchema = z.object({
  id: z.string().min(1),
  cognitoId: z.string().min(1),
  email: z.string().email(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type User = z.infer<typeof userSchema>;
