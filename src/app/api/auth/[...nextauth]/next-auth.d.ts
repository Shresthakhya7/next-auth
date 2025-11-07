// types/next-auth.d.ts
import NextAuth, { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    expires?: number;
  }

  interface User extends DefaultUser {
    // any custom fields from Keycloak user can go here
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    expires?: number;
  }
}
