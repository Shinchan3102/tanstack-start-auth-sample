import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin, apiKey, magicLink } from "better-auth/plugins";
import { reactStartCookies } from "better-auth/react-start";
import { database } from "./database.js";
import { environmentConfig } from "./config.js";

export const auth = betterAuth({
  database: drizzleAdapter(database, {
    provider: "pg",
  }),
  secret: environmentConfig.BETTER_AUTH_SECRET,
  plugins: [
    apiKey(),
    admin(),
    reactStartCookies()
  ],
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
  socialProviders: {
    ...(environmentConfig.GOOGLE_CLIENT_ID && environmentConfig.GOOGLE_CLIENT_SECRET && {
      google: {
        clientId: environmentConfig.GOOGLE_CLIENT_ID,
        clientSecret: environmentConfig.GOOGLE_CLIENT_SECRET,
      },
    }),
  },
  baseURL: environmentConfig.BETTER_AUTH_URL,
  trustedOrigins: [
    "http://localhost:3000",
  ],
});
