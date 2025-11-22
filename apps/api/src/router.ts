import { initTRPC } from '@trpc/server';
import { z } from 'zod';
import { Context } from './context';
import type { HelloResponse, User } from '@workspace/shared';
import SuperJSON from 'superjson';
const t = initTRPC.context<Context>().create({
  transformer: SuperJSON
});

export const appRouter = t.router({
  hello: t.procedure.query((): HelloResponse<string> => {
    return {
      message: 'Hello from tRPC on Cloudflare Workers!',
      timestamp: new Date().toISOString(),
      data: 'Hello from tRPC on Cloudflare Workers!',
    };
  }),

  getUserById: t.procedure
    .input(z.object({ id: z.string() }))
    .query(({ input }): User => {
      // Example - in real app, fetch from database
      return {
        id: input.id,
        name: 'John Doe',
        email: 'john@example.com',
        createdAt: new Date().toISOString(),
      };
    }),

  createUser: t.procedure
    .input(
      z.object({
        name: z.string(),
        email: z.string().email(),
      })
    )
    .mutation(({ input }): User => {
      // Example - in real app, save to database
      return {
        id: Math.random().toString(36).substr(2, 9),
        name: input.name,
        email: input.email,
        createdAt: new Date().toISOString(),
      };
    }),
});

export type AppRouter = typeof appRouter;
