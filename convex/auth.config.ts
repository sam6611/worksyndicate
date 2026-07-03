import { type AuthConfig } from "convex/server";

export default {
  providers: [
    {
      domain: "https://rested-stork-76.clerk.accounts.dev",
      applicationID: "convex",
    },
  ],
} satisfies AuthConfig;