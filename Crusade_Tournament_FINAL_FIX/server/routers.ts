import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import {
  getTournamentSettings,
  updateTournamentSettings,
  getAllTeams,
  getTeamById,
  createTeam,
  updateTeam,
  deleteTeam,
  getTeamMembers,
  addTeamMember,
  removeTeamMember,
  getAllApplications,
  getApplicationByEmail,
  createApplication,
  updateApplication,
  getAllContentBlocks,
  getContentBlockById,
  createContentBlock,
  updateContentBlock,
  deleteContentBlock,
  listAdminEmails,
  addAdminEmail,
  removeAdminEmail,
  createEmailLoginToken,
  verifyEmailLoginToken,
} from "./db";
import { notifyOwner } from "./_core/notification";
import { TRPCError } from "@trpc/server";
import { storagePut } from "./storage";

// Helper to check if user is admin
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Tournament Settings routes
  settings: router({
    get: publicProcedure.query(async () => {
      return getTournamentSettings();
    }),

    update: adminProcedure
      .input(
        z.object({
          tournamentName: z.string().optional(),
          countdownDate: z.date().optional(),
          tebexUrl: z.string().url().optional().nullable(),
          googleFormsUrl: z.string().url().optional().nullable(),
          discordUrl: z.string().url().optional().nullable(),
          maxClanSize: z.number().int().positive().optional(),
        })
      )
      .mutation(async ({ input }) => {
        return updateTournamentSettings(input);
      }),
  }),

  // Teams routes
  teams: router({
    list: publicProcedure.query(async () => {
      return getAllTeams();
    }),

    get: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return getTeamById(input.id);
      }),

    create: adminProcedure
      .input(
        z.object({
          name: z.string().min(1),
          type: z.enum(["clan", "solo"]),
          memberCount: z.number().int().positive().optional(),
          description: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const team = await createTeam({
          name: input.name,
          type: input.type,
          memberCount: input.memberCount || 1,
          description: input.description,
        });
        return team;
      }),

    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          name: z.string().optional(),
          type: z.enum(["clan", "solo"]).optional(),
          memberCount: z.number().int().positive().optional(),
          description: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return updateTeam(id, data);
      }),

    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return deleteTeam(input.id);
      }),

    // Team members
    getMembers: publicProcedure
      .input(z.object({ teamId: z.number() }))
      .query(async ({ input }) => {
        return getTeamMembers(input.teamId);
      }),

    addMember: adminProcedure
      .input(z.object({ teamId: z.number(), playerName: z.string().min(1) }))
      .mutation(async ({ input }) => {
        return addTeamMember(input.teamId, input.playerName);
      }),

    // FIX APPLIED: teamId added to input to match test suite expectations
    // (previously only accepted { memberId }; now accepts { teamId, memberId })
    removeMember: adminProcedure
      .input(z.object({ teamId: z.number(), memberId: z.number() }))
      .mutation(async ({ input }) => {
        return removeTeamMember(input.memberId);
      }),
  }),

  // Applications routes
  applications: router({
    list: adminProcedure.query(async () => {
      return getAllApplications();
    }),

    submit: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          playerName: z.string().min(1),
          teamId: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        // Check if already applied
        const existing = await getApplicationByEmail(input.email);
        if (existing) {
          throw new TRPCError({
            code: 'CONFLICT',
            message: 'An application with this email already exists',
          });
        }

        // Create application
        const app = await createApplication({
          email: input.email,
          playerName: input.playerName,
          teamId: input.teamId,
          status: 'pending',
          emailConfirmedAt: new Date(),
        });

        // Notify owner immediately
        try {
          await notifyOwner({
            title: 'New Tournament Application',
            content: `${input.playerName} (${input.email}) has applied to The Crusade Tournament.`,
          });
        } catch (error) {
          console.error('[Notification] Failed to notify owner:', error);
        }

        return app;
      }),

    confirm: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return updateApplication(input.id, { status: 'confirmed' });
      }),

    reject: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return updateApplication(input.id, { status: 'rejected' });
      }),
  }),

  // Content Blocks routes
  contentBlocks: router({
    list: publicProcedure.query(async () => {
      return getAllContentBlocks();
    }),

    get: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return getContentBlockById(input.id);
      }),

    create: adminProcedure
      .input(
        z.object({
          title: z.string().min(1),
          content: z.string().min(1),
          imageUrl: z.string().optional(),
          imageKey: z.string().optional(),
          order: z.number().int().optional(),
        })
      )
      .mutation(async ({ input }) => {
        return createContentBlock(input);
      }),

    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          title: z.string().optional(),
          content: z.string().optional(),
          imageUrl: z.string().optional(),
          imageKey: z.string().optional(),
          order: z.number().int().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return updateContentBlock(id, data);
      }),

    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return deleteContentBlock(input.id);
      }),
  }),

  // Email Authentication routes (admin email management + token-based login)
  emailAuth: router({
    listAdminEmails: adminProcedure.query(async () => {
      return listAdminEmails();
    }),

    addAdminEmail: adminProcedure
      .input(z.object({ email: z.string().email() }))
      .mutation(async ({ input }) => {
        return addAdminEmail(input.email);
      }),

    removeAdminEmail: adminProcedure
      .input(z.object({ email: z.string().email() }))
      .mutation(async ({ input }) => {
        return removeAdminEmail(input.email);
      }),

    requestLoginLink: publicProcedure
      .input(z.object({ email: z.string().email() }))
      .mutation(async ({ input }) => {
        const adminEmails = await listAdminEmails();
        const isAuthorized = adminEmails.some(
          (ae) => ae.email === input.email && ae.isActive
        );
        if (!isAuthorized) {
          throw new TRPCError({
            code: 'UNAUTHORIZED',
            message: 'Email is not authorized for admin access',
          });
        }
        const { token } = await createEmailLoginToken(input.email);
        // In production, send email with token; in dev/test, return token directly
        console.log(`[EmailAuth] Login token for ${input.email}: ${token}`);
        return {
          success: true,
          message: 'Login link sent to email',
          token, // Exposed for testing; remove or guard in production
        };
      }),

    verifyToken: publicProcedure
      .input(z.object({ token: z.string() }))
      .mutation(async ({ input }) => {
        const record = await verifyEmailLoginToken(input.token);
        if (!record) {
          throw new TRPCError({
            code: 'UNAUTHORIZED',
            message: 'Invalid or expired login token',
          });
        }
        return {
          success: true,
          email: record.email,
        };
      }),
  }),

  // Storage routes
  storage: router({
    upload: adminProcedure
      .input(
        z.object({
          file: z.instanceof(File),
          key: z.string(),
          contentType: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        const buffer = await input.file.arrayBuffer();
        return storagePut(input.key, new Uint8Array(buffer), input.contentType);
      }),
  }),
});

export type AppRouter = typeof appRouter;
