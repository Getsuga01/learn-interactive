import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import { z } from "zod";
import { db } from "./db";
import { compare, hash } from "bcryptjs";

declare module "next-auth" {
  interface User {
    role?: string;
    xp?: number;
    level?: number;
    streak?: number;
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(db),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },
  providers: [
    GitHub({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
    Google({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const parsed = z
          .object({ email: z.string().email(), password: z.string().min(8) })
          .safeParse(credentials);
        if (!parsed.success) return null;

        const { email, password } = parsed.data;
        const user = await db.user.findUnique({ where: { email } });
        if (!user?.password) return null;

        const valid = await compare(password, user.password);
        if (!valid) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role,
          xp: user.xp,
          level: user.level,
          streak: user.streak,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const extra = token as unknown as Record<string, unknown>;
        const u = user as unknown as {
          id: string;
          role?: string;
          xp?: number;
          level?: number;
          streak?: number;
        };
        extra.id = u.id;
        extra.role = u.role;
        extra.xp = u.xp;
        extra.level = u.level;
        extra.streak = u.streak;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        const extra = token as unknown as Record<string, unknown>;
        const sessionUser = session.user as unknown as Record<string, unknown>;
        sessionUser.id = extra.id;
        sessionUser.role = extra.role;
        sessionUser.xp = extra.xp;
        sessionUser.level = extra.level;
        sessionUser.streak = extra.streak;
      }
      return session;
    },
  },
});

export async function registerUser(email: string, password: string, name: string) {
  const existing = await db.user.findUnique({ where: { email } });
  if (existing) throw new Error("Email already registered");

  const usernameBase = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
  let username = usernameBase;
  let counter = 1;
  while (await db.user.findUnique({ where: { username } })) {
    username = `${usernameBase}-${counter++}`;
  }

  const hashed = await hash(password, 12);
  return db.user.create({
    data: { email, password: hashed, name, username },
  });
}