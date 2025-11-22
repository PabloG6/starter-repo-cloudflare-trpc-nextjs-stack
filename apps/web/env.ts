import { createEnv } from "@t3-oss/env-core";
import z from "zod";

export const env = createEnv({
    clientPrefix: "NEXT_PUBLIC_",

    server: {

    },     client: {
        NEXT_PUBLIC_BASE_URL: z.string().url().default("http://localhost:3333"),
        NEXT_PUBLIC_API_URL: z.string().url().default("http://localhost:3400"),
    },

    runtimeEnv: process.env

});