import { createTRPCContext } from "@trpc/tanstack-react-query";
import { AppRouter } from "@workspace/api/src/router";

export const {TRPCProvider, useTRPC} = createTRPCContext<AppRouter>();


