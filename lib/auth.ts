import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/db";
import SuperAdmin from "@/models/SuperAdmin";
import Admin from "@/models/Admin";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Invalid credentials");
        }

        await dbConnect();

        // Check SuperAdmin first
        const superAdmin = await SuperAdmin.findOne({ email: credentials.email });
        if (superAdmin) {
          const isValid = await bcrypt.compare(credentials.password, superAdmin.password);
          if (isValid) {
            return {
              id: superAdmin._id.toString(),
              email: superAdmin.email,
              name: superAdmin.name,
              role: "superadmin",
            };
          }
        }

        // Check Admin
        const admin = await Admin.findOne({ email: credentials.email });
        if (admin) {
          // Check if admin is blocked
          if (admin.isBlocked) {
            throw new Error("Your account has been blocked");
          }

          // Check if admin has active subscription
          if (!admin.isSubscribed) {
            throw new Error("Your subscription is not active");
          }

          const isValid = await bcrypt.compare(credentials.password, admin.password);
          if (isValid) {
            return {
              id: admin._id.toString(),
              email: admin.email,
              name: admin.name,
              role: "admin",
            };
          }
        }

        throw new Error("Invalid email or password");
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as string;
        session.user.id = token.id as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
};
