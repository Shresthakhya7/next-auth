import NextAuth, { AuthOptions } from "next-auth";
import KeycloakProvider from "next-auth/providers/keycloak";

export const authOptions: AuthOptions = {
  providers: [
    KeycloakProvider({
      clientId: process.env.KEYCLOAK_CLIENT_ID,
      clientSecret: process.env.KEYCLOAK_CLIENT_SECRET,
      issuer: process.env.KEYCLOAK_ISSUER,
    }),
  ],

  // JWT configuration
  session: {
    strategy: "jwt",
    maxAge: 30, // session expires after 30 seconds
  },

  callbacks: {
    // Store access token in JWT
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token; // store Keycloak access token
        token.expires = Date.now() + 30 * 1000; // set expiry 30 seconds from now
      }

      // Optional: refresh token logic can go here if needed
      return token;
    },

    // Make access token available in session
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.expires = token.expires; // pass custom expiry
      return session;
    },
  },

  pages: {
    signIn: "/auth/signin",
    signOut: "/auth/signout",
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
