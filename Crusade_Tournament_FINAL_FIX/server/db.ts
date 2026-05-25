import { eq, and, desc, asc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  tournamentSettings,
  teams,
  teamMembers,
  applications,
  contentBlocks,
  adminEmails,
  emailLoginTokens,
  matches,
  standings,
  type TournamentSettings,
  type InsertTournamentSettings,
  type Team,
  type TeamMember,
  type Application,
  type ContentBlock,
  type InsertTeam,
  type InsertApplication,
  type InsertContentBlock,
  type AdminEmail,
  type InsertAdminEmail,
  type EmailLoginToken,
  type InsertEmailLoginToken,
  type Match,
  type InsertMatch,
  type Standing,
  type InsertStanding,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ============================================================================
// User Management
// ============================================================================

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============================================================================
// Tournament Settings
// ============================================================================

export async function getTournamentSettings(): Promise<TournamentSettings | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get settings: database not available");
    return null;
  }

  const result = await db.select().from(tournamentSettings).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateTournamentSettings(
  data: Partial<Omit<TournamentSettings, "id" | "createdAt" | "updatedAt">>
): Promise<TournamentSettings> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const existing = await getTournamentSettings();
  if (!existing) {
    // Create default settings if none exist
    const defaultSettings: InsertTournamentSettings = {
      tournamentName: "The Crusade Tournament",
      countdownDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      maxClanSize: 8,
    };
    await db.insert(tournamentSettings).values(defaultSettings);
    const updated = await getTournamentSettings();
    if (!updated) throw new Error("Failed to create tournament settings");
    return updated;
  }

  await db
    .update(tournamentSettings)
    .set(data)
    .where(eq(tournamentSettings.id, existing.id));

  const result = await getTournamentSettings();
  if (!result) throw new Error("Failed to update tournament settings");
  return result;
}

// ============================================================================
// Teams
// ============================================================================

export async function getAllTeams(): Promise<Team[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get teams: database not available");
    return [];
  }

  return db.select().from(teams).orderBy(asc(teams.name));
}

export async function getTeamById(id: number): Promise<Team | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get team: database not available");
    return null;
  }

  const result = await db.select().from(teams).where(eq(teams.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function createTeam(data: InsertTeam): Promise<Team> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db.insert(teams).values(data);
  const teamId = result[0].insertId;
  const team = await getTeamById(Number(teamId));
  if (!team) throw new Error("Failed to create team");
  return team;
}

export async function updateTeam(
  id: number,
  data: Partial<Omit<Team, "id" | "createdAt" | "updatedAt">>
): Promise<Team> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db.update(teams).set(data).where(eq(teams.id, id));
  const team = await getTeamById(id);
  if (!team) throw new Error("Failed to update team");
  return team;
}

export async function deleteTeam(id: number): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  // Delete team members first
  await db.delete(teamMembers).where(eq(teamMembers.teamId, id));
  // Delete team
  await db.delete(teams).where(eq(teams.id, id));
  return true;
}

// ============================================================================
// Team Members
// ============================================================================

export async function getTeamMembers(teamId: number): Promise<TeamMember[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get team members: database not available");
    return [];
  }

  return db
    .select()
    .from(teamMembers)
    .where(eq(teamMembers.teamId, teamId))
    .orderBy(asc(teamMembers.playerName));
}

export async function addTeamMember(teamId: number, playerName: string): Promise<TeamMember> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db
    .insert(teamMembers)
    .values({ teamId, playerName });
  const memberId = result[0].insertId;

  // Update team member count
  const members = await getTeamMembers(teamId);
  await updateTeam(teamId, { memberCount: members.length + 1 });

  const member = await db
    .select()
    .from(teamMembers)
    .where(eq(teamMembers.id, Number(memberId)))
    .limit(1);

  if (member.length === 0) throw new Error("Failed to add team member");
  return member[0];
}

export async function removeTeamMember(memberId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const member = await db
    .select()
    .from(teamMembers)
    .where(eq(teamMembers.id, memberId))
    .limit(1);

  if (member.length === 0) throw new Error("Team member not found");

  const teamId = member[0].teamId;
  await db.delete(teamMembers).where(eq(teamMembers.id, memberId));

  // Update team member count
  const members = await getTeamMembers(teamId);
  await updateTeam(teamId, { memberCount: Math.max(1, members.length) });

  return true;
}

// ============================================================================
// Applications
// ============================================================================

export async function getAllApplications(): Promise<Application[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get applications: database not available");
    return [];
  }

  return db.select().from(applications).orderBy(desc(applications.createdAt));
}

export async function getApplicationByEmail(email: string): Promise<Application | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get application: database not available");
    return null;
  }

  const result = await db
    .select()
    .from(applications)
    .where(eq(applications.email, email))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function createApplication(data: InsertApplication): Promise<Application> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db.insert(applications).values(data);
  const appId = result[0].insertId;

  const app = await db
    .select()
    .from(applications)
    .where(eq(applications.id, Number(appId)))
    .limit(1);

  if (app.length === 0) throw new Error("Failed to create application");
  return app[0];
}

export async function updateApplication(
  id: number,
  data: Partial<Omit<Application, "id" | "createdAt" | "updatedAt">>
): Promise<Application> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db.update(applications).set(data).where(eq(applications.id, id));

  const app = await db
    .select()
    .from(applications)
    .where(eq(applications.id, id))
    .limit(1);

  if (app.length === 0) throw new Error("Failed to update application");
  return app[0];
}

// ============================================================================
// Content Blocks
// ============================================================================

export async function getAllContentBlocks(): Promise<ContentBlock[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get content blocks: database not available");
    return [];
  }

  return db.select().from(contentBlocks).orderBy(asc(contentBlocks.order));
}

export async function getContentBlockById(id: number): Promise<ContentBlock | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get content block: database not available");
    return null;
  }

  const result = await db
    .select()
    .from(contentBlocks)
    .where(eq(contentBlocks.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function createContentBlock(data: InsertContentBlock): Promise<ContentBlock> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db.insert(contentBlocks).values(data);
  const blockId = result[0].insertId;

  const block = await getContentBlockById(Number(blockId));
  if (!block) throw new Error("Failed to create content block");
  return block;
}

export async function updateContentBlock(
  id: number,
  data: Partial<Omit<ContentBlock, "id" | "createdAt" | "updatedAt">>
): Promise<ContentBlock> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db.update(contentBlocks).set(data).where(eq(contentBlocks.id, id));

  const block = await getContentBlockById(id);
  if (!block) throw new Error("Failed to update content block");
  return block;
}

export async function deleteContentBlock(id: number): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db.delete(contentBlocks).where(eq(contentBlocks.id, id));
  return true;
}


// ============================================================================
// Admin Email Management
// ============================================================================

export async function isAdminEmail(email: string): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  const result = await db
    .select()
    .from(adminEmails)
    .where(eq(adminEmails.email, email.toLowerCase()))
    .limit(1);

  return result.length > 0 && result[0]?.isActive === true;
}

export async function addAdminEmail(email: string): Promise<AdminEmail> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const normalizedEmail = email.toLowerCase();
  
  // Check if already exists
  const existing = await db
    .select()
    .from(adminEmails)
    .where(eq(adminEmails.email, normalizedEmail))
    .limit(1);

  if (existing.length > 0) {
    return existing[0]!;
  }

  await db
    .insert(adminEmails)
    .values({ email: normalizedEmail });

  // Fetch the inserted record
  const result = await db
    .select()
    .from(adminEmails)
    .where(eq(adminEmails.email, normalizedEmail))
    .limit(1);

  return result[0]!;
}

export async function removeAdminEmail(email: string): Promise<boolean> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .delete(adminEmails)
    .where(eq(adminEmails.email, email.toLowerCase()));

  return true;
}

export async function listAdminEmails(): Promise<AdminEmail[]> {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(adminEmails).where(eq(adminEmails.isActive, true));
}

// ============================================================================
// Email Login Token Management
// ============================================================================

export async function createEmailLoginToken(
  email: string,
  token: string,
  expiresInMinutes: number = 15
): Promise<EmailLoginToken> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const expiresAt = new Date(Date.now() + expiresInMinutes * 60 * 1000);
  const normalizedEmail = email.toLowerCase();

  await db
    .insert(emailLoginTokens)
    .values({
      email: normalizedEmail,
      token,
      expiresAt,
    });

  // Fetch the inserted record
  const result = await db
    .select()
    .from(emailLoginTokens)
    .where(eq(emailLoginTokens.token, token))
    .limit(1);

  return result[0]!;
}

export async function getEmailLoginToken(token: string): Promise<EmailLoginToken | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(emailLoginTokens)
    .where(eq(emailLoginTokens.token, token))
    .limit(1);

  if (result.length === 0) return null;

  const loginToken = result[0]!;

  // Check if token is expired
  if (new Date() > loginToken.expiresAt) {
    return null;
  }

  // Check if token was already used
  if (loginToken.usedAt) {
    return null;
  }

  return loginToken;
}

export async function useEmailLoginToken(tokenId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(emailLoginTokens)
    .set({ usedAt: new Date() })
    .where(eq(emailLoginTokens.id, tokenId));

  return true;
}

export async function cleanupExpiredTokens(): Promise<number> {
  const db = await getDb();
  if (!db) return 0;

  const result = await db
    .delete(emailLoginTokens)
    .where(desc(emailLoginTokens.expiresAt));

  return 0; // Drizzle doesn't return affected rows count easily
}


// ============================================================================
// Tournament Bracket & Standings
// ============================================================================

export async function createMatch(data: InsertMatch): Promise<Match> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(matches).values(data);
  const matchId = result[0].insertId;

  const match = await db
    .select()
    .from(matches)
    .where(eq(matches.id, matchId))
    .limit(1);

  return match[0]!;
}

export async function getMatchesByStage(stage: number): Promise<Match[]> {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(matches)
    .where(eq(matches.stage, stage))
    .orderBy(matches.matchNumber);
}

export async function updateMatch(
  matchId: number,
  data: Partial<Match>
): Promise<Match> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(matches)
    .set(data)
    .where(eq(matches.id, matchId));

  const result = await db
    .select()
    .from(matches)
    .where(eq(matches.id, matchId))
    .limit(1);

  return result[0]!;
}

export async function getStandingsByStage(stage: number): Promise<Standing[]> {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(standings)
    .where(eq(standings.stage, stage))
    .orderBy(standings.rank);
}

export async function getTeamStanding(teamId: number, stage: number): Promise<Standing | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(standings)
    .where(and(eq(standings.teamId, teamId), eq(standings.stage, stage)))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function createOrUpdateStanding(data: InsertStanding): Promise<Standing> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Check if standing exists
  const existing = await getTeamStanding(data.teamId!, data.stage!);

  if (existing) {
    await db
      .update(standings)
      .set(data)
      .where(and(eq(standings.teamId, data.teamId!), eq(standings.stage, data.stage!)));

    return getTeamStanding(data.teamId!, data.stage!) as Promise<Standing>;
  } else {
    const result = await db.insert(standings).values(data);
    const standingId = result[0].insertId;

    const standing = await db
      .select()
      .from(standings)
      .where(eq(standings.id, standingId))
      .limit(1);

    return standing[0]!;
  }
}

export async function getAllMatches(): Promise<Match[]> {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(matches).orderBy(matches.stage, matches.matchNumber);
}

export async function getAllStandings(): Promise<Standing[]> {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(standings).orderBy(standings.stage, standings.rank);
}
