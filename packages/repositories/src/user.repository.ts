import { eq } from "@performo/database";
import { type User, getDb, user } from "@performo/database";

/**
 * User repository for managing user data
 */
export class UserRepository {
  /**
   * Find user by ID
   */
  async findById(id: string): Promise<User | null> {
    const db = getDb();
    const [foundUser] = await db.select().from(user).where(eq(user.id, id));
    return foundUser || null;
  }

  /**
   * Find user by email
   */
  async findByEmail(email: string): Promise<User | null> {
    const db = getDb();
    const [foundUser] = await db.select().from(user).where(eq(user.email, email));
    return foundUser || null;
  }
}

export const userRepository = new UserRepository();
