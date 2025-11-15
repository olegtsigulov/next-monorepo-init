import { eq } from "@performo/database";
import { type Session, getDb, session } from "@performo/database";

/**
 * Session repository for managing user sessions
 */
export class SessionRepository {
  /**
   * Find session by ID
   */
  async findById(id: string): Promise<Session | null> {
    const db = getDb();
    const [foundSession] = await db.select().from(session).where(eq(session.id, id));
    return foundSession || null;
  }

  /**
   * Find session by token
   */
  async findByToken(token: string): Promise<Session | null> {
    const db = getDb();
    const [foundSession] = await db.select().from(session).where(eq(session.token, token));
    return foundSession || null;
  }

  /**
   * Find all sessions for a user
   */
  async findByUserId(userId: string): Promise<Session[]> {
    const db = getDb();
    return db.select().from(session).where(eq(session.userId, userId));
  }
  /**
   * Update session
   */
  async update(id: string, data: Partial<Omit<Session, "id">>): Promise<Session | null> {
    const db = getDb();
    const [updatedSession] = await db
      .update(session)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(session.id, id))
      .returning();
    return updatedSession || null;
  }
}

export const sessionRepository = new SessionRepository();
