import { describe, it, expect, beforeEach, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock user context
function createMockContext(role: "admin" | "user" = "admin"): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "test-user",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "manus",
      role,
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("Tournament Routers", () => {
  describe("settings", () => {
    it("should get tournament settings", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.settings.get();
      expect(result).toBeDefined();
      expect(result.tournamentName).toBeDefined();
      expect(result.maxClanSize).toBeGreaterThan(0);
    });

    it("should require admin to update settings", async () => {
      const ctx = createMockContext("user");
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.settings.update({
          tournamentName: "New Name",
        });
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });
  });

  describe("teams", () => {
    it("should list all teams", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.teams.list();
      expect(Array.isArray(result)).toBe(true);
    });

    it("should require admin to create team", async () => {
      const ctx = createMockContext("user");
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.teams.create({
          name: "Test Clan",
          type: "clan",
        });
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });

    it("should create a team as admin", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      const result = await caller.teams.create({
        name: "Test Clan",
        type: "clan",
        description: "A test clan",
      });

      expect(result).toBeDefined();
      expect(result.name).toBe("Test Clan");
      expect(result.type).toBe("clan");
      expect(result.id).toBeGreaterThan(0);
    });

    it("should require admin to delete team", async () => {
      const ctx = createMockContext("user");
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.teams.delete({ id: 999 });
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });
  });

  describe("applications", () => {
    it("should allow public submission", async () => {
      const ctx = createMockContext("user");
      const caller = appRouter.createCaller(ctx);

      const result = await caller.applications.submit({
        email: `test-${Date.now()}@example.com`,
        playerName: "Test Player",
      });

      expect(result).toBeDefined();
      expect(result.status).toBe("pending");
      expect(result.email).toBeDefined();
    });

    it("should prevent duplicate applications", async () => {
      const ctx = createMockContext("user");
      const caller = appRouter.createCaller(ctx);
      const email = `duplicate-${Date.now()}@example.com`;

      // First submission
      await caller.applications.submit({
        email,
        playerName: "Test Player",
      });

      // Second submission with same email
      try {
        await caller.applications.submit({
          email,
          playerName: "Another Player",
        });
        expect.fail("Should have thrown CONFLICT error");
      } catch (error: any) {
        expect(error.code).toBe("CONFLICT");
      }
    });

    it("should require admin to list applications", async () => {
      const ctx = createMockContext("user");
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.applications.list();
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });

    it("should allow admin to confirm applications", async () => {
      const adminCtx = createMockContext("admin");
      const userCtx = createMockContext("user");
      const adminCaller = appRouter.createCaller(adminCtx);
      const userCaller = appRouter.createCaller(userCtx);

      // Create application
      const app = await userCaller.applications.submit({
        email: `confirm-${Date.now()}@example.com`,
        playerName: "Test Player",
      });

      // Confirm application
      const confirmed = await adminCaller.applications.confirm({ id: app.id });
      expect(confirmed.status).toBe("confirmed");
    });
  });

  describe("contentBlocks", () => {
    it("should list all content blocks", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.contentBlocks.list();
      expect(Array.isArray(result)).toBe(true);
    });

    it("should require admin to create content block", async () => {
      const ctx = createMockContext("user");
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.contentBlocks.create({
          title: "Test Block",
          content: "Test content",
        });
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });

    it("should create content block as admin", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      const result = await caller.contentBlocks.create({
        title: "Test Block",
        content: "Test content",
      });

      expect(result).toBeDefined();
      expect(result.title).toBe("Test Block");
      expect(result.content).toBe("Test content");
      expect(result.id).toBeGreaterThan(0);
    });
  });

  describe("auth", () => {
    it("should return current user", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.auth.me();
      expect(result).toBeDefined();
      expect(result?.openId).toBe("test-user");
      expect(result?.role).toBe("admin");
    });

    it("should allow logout", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.auth.logout();
      expect(result.success).toBe(true);
    });
  });

  describe("teams - extended", () => {
    it("should update a team as admin", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      // Create team
      const team = await caller.teams.create({
        name: "Original Clan",
        type: "clan",
        description: "Original description",
      });

      // Update team
      const updated = await caller.teams.update({
        id: team.id,
        name: "Updated Clan",
        description: "Updated description",
      });

      expect(updated.name).toBe("Updated Clan");
      expect(updated.description).toBe("Updated description");
    });

    it("should get a team by id", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      // Create team
      const team = await caller.teams.create({
        name: "Test Clan",
        type: "clan",
      });

      // Get team
      const retrieved = await caller.teams.get({ id: team.id });
      expect(retrieved).toBeDefined();
      expect(retrieved?.name).toBe("Test Clan");
    });

    it("should add team member as admin", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      // Create team
      const team = await caller.teams.create({
        name: "Test Clan",
        type: "clan",
      });

      // Add member
      const member = await caller.teams.addMember({
        teamId: team.id,
        playerName: "Player One",
      });

      expect(member).toBeDefined();
      expect(member.playerName).toBe("Player One");
      expect(member.teamId).toBe(team.id);
    });

    it("should get team members", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      // Create team
      const team = await caller.teams.create({
        name: "Test Clan",
        type: "clan",
      });

      // Add member
      await caller.teams.addMember({
        teamId: team.id,
        playerName: "Player One",
      });

      // Get members
      const members = await caller.teams.getMembers({ teamId: team.id });
      expect(Array.isArray(members)).toBe(true);
      expect(members.length).toBeGreaterThan(0);
    });

    it("should remove team member as admin", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      // Create team
      const team = await caller.teams.create({
        name: "Test Clan",
        type: "clan",
      });

      // Add member
      const member = await caller.teams.addMember({
        teamId: team.id,
        playerName: "Player One",
      });

      // Remove member
      const result = await caller.teams.removeMember({
        teamId: team.id,
        memberId: member.id,
      });

      expect(result).toBe(true);
    });
  });

  describe("contentBlocks - extended", () => {
    it("should get a content block by id", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      // Create content block
      const block = await caller.contentBlocks.create({
        title: "Test Block",
        content: "Test content",
      });

      // Get block
      const retrieved = await caller.contentBlocks.get({ id: block.id });
      expect(retrieved).toBeDefined();
      expect(retrieved?.title).toBe("Test Block");
    });

    it("should update content block as admin", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      // Create content block
      const block = await caller.contentBlocks.create({
        title: "Original Title",
        content: "Original content",
      });

      // Update block
      const updated = await caller.contentBlocks.update({
        id: block.id,
        title: "Updated Title",
        content: "Updated content",
      });

      expect(updated.title).toBe("Updated Title");
      expect(updated.content).toBe("Updated content");
    });

    it("should delete content block as admin", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      // Create content block
      const block = await caller.contentBlocks.create({
        title: "Test Block",
        content: "Test content",
      });

      // Delete block
      const result = await caller.contentBlocks.delete({ id: block.id });
      expect(result).toBe(true);
    });

    it("should prevent non-admin from deleting content block", async () => {
      const ctx = createMockContext("user");
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.contentBlocks.delete({ id: 999 });
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });
  });

  describe("applications - extended", () => {
    it("should reject application as admin", async () => {
      const adminCtx = createMockContext("admin");
      const userCtx = createMockContext("user");
      const adminCaller = appRouter.createCaller(adminCtx);
      const userCaller = appRouter.createCaller(userCtx);

      // Create application
      const app = await userCaller.applications.submit({
        email: `reject-${Date.now()}@example.com`,
        playerName: "Test Player",
      });

      // Reject application
      const rejected = await adminCaller.applications.reject({ id: app.id });
      expect(rejected.status).toBe("rejected");
    });

    it("should list applications as admin", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      const result = await caller.applications.list();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("settings - extended", () => {
    it("should update settings as admin", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      const updated = await caller.settings.update({
        tournamentName: "Updated Tournament Name",
        maxClanSize: 10,
      });

      expect(updated.tournamentName).toBe("Updated Tournament Name");
      expect(updated.maxClanSize).toBe(10);
    });
  });

  describe("system routes", () => {
    it("should return health status", async () => {
      const ctx = createMockContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.system.health({ timestamp: Date.now() });
      expect(result).toBeDefined();
    });

    it("should allow admin to notify owner", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      const result = await caller.system.notifyOwner({
        title: "Test Notification",
        content: "Test content",
      });

      expect(typeof result.success).toBe("boolean");
    });

    it("should prevent non-admin from notifying owner", async () => {
      const ctx = createMockContext("user");
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.system.notifyOwner({
          title: "Test",
          content: "Test",
        });
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });
  });

  describe("emailAuth", () => {
    it("should request login link for authorized admin email", async () => {
      const ctx = createMockContext("user");
      const caller = appRouter.createCaller(ctx);

      // First add the email as admin
      const adminCtx = createMockContext("admin");
      const adminCaller = appRouter.createCaller(adminCtx);
      const testEmail = `admin-${Date.now()}@example.com`;
      await adminCaller.emailAuth.addAdminEmail({ email: testEmail });

      // Now request login link
      const result = await caller.emailAuth.requestLoginLink({ email: testEmail });
      expect(result.success).toBe(true);
      expect(result.message).toBe("Login link sent to email");
      expect(result.token).toBeDefined();
    });

    it("should reject login link for unauthorized email", async () => {
      const ctx = createMockContext("user");
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.emailAuth.requestLoginLink({ email: "unauthorized@example.com" });
        expect.fail("Should have thrown UNAUTHORIZED error");
      } catch (error: any) {
        expect(error.code).toBe("UNAUTHORIZED");
      }
    });

    it("should verify valid login token", async () => {
      const ctx = createMockContext("user");
      const caller = appRouter.createCaller(ctx);

      // First add the email and request login link
      const adminCtx = createMockContext("admin");
      const adminCaller = appRouter.createCaller(adminCtx);
      const testEmail = `verify-${Date.now()}@example.com`;
      await adminCaller.emailAuth.addAdminEmail({ email: testEmail });

      const loginResponse = await caller.emailAuth.requestLoginLink({ email: testEmail });
      const token = loginResponse.token;

      // Now verify the token
      const verifyResult = await caller.emailAuth.verifyToken({ token });
      expect(verifyResult.success).toBe(true);
      expect(verifyResult.email).toBe(testEmail);
    });

    it("should reject invalid login token", async () => {
      const ctx = createMockContext("user");
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.emailAuth.verifyToken({ token: "invalid-token" });
        expect.fail("Should have thrown UNAUTHORIZED error");
      } catch (error: any) {
        expect(error.code).toBe("UNAUTHORIZED");
      }
    });

    it("should add admin email as admin", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      const testEmail = `new-admin-${Date.now()}@example.com`;
      const result = await caller.emailAuth.addAdminEmail({ email: testEmail });

      expect(result).toBeDefined();
      expect(result.email).toBe(testEmail);
      expect(result.isActive).toBe(true);
    });

    it("should prevent non-admin from adding admin email", async () => {
      const ctx = createMockContext("user");
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.emailAuth.addAdminEmail({ email: "test@example.com" });
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });

    it("should list admin emails as admin", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      // Add a test email
      const testEmail = `list-admin-${Date.now()}@example.com`;
      await caller.emailAuth.addAdminEmail({ email: testEmail });

      // List admin emails
      const result = await caller.emailAuth.listAdminEmails();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });

    it("should remove admin email as admin", async () => {
      const ctx = createMockContext("admin");
      const caller = appRouter.createCaller(ctx);

      const testEmail = `remove-admin-${Date.now()}@example.com`;
      await caller.emailAuth.addAdminEmail({ email: testEmail });

      const result = await caller.emailAuth.removeAdminEmail({ email: testEmail });
      expect(result).toBe(true);
    });
  });
});
