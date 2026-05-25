import { publicProcedure, router, protectedProcedure } from './trpc';
import { z } from 'zod';

export const systemRouter = router({
  health: publicProcedure
    .input(z.object({ timestamp: z.number() }))
    .query(({ input }) => {
      return {
        status: 'ok',
        serverTime: new Date().toISOString(),
        receivedTimestamp: input.timestamp,
      };
    }),
  
  notifyOwner: protectedProcedure
    .input(z.object({
      title: z.string(),
      content: z.string(),
    }))
    .mutation(async ({ input }) => {
      // Mock notification logic
      console.log(`[Notification] ${input.title}: ${input.content}`);
      return { success: true };
    }),
});
