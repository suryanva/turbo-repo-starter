import { router, publicProcedure } from "./trpc.js";

export const appRouter = router({
    healthCheck: publicProcedure.query(() => {
        return { message: "OK" };
    }),
});

export type AppRouter = typeof appRouter;


