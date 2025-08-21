import { type NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export const authOptions: NextAuthOptions = {
	adapter: PrismaAdapter(prisma),
	providers: [
		Credentials({
			name: "Credentials",
			credentials: {
				email: { label: "Email", type: "email" },
				password: { label: "Password", type: "password" },
			},
			async authorize(credentials) {
				if (!credentials?.email || !credentials?.password) return null;
				const user = await prisma.user.findUnique({ where: { email: credentials.email } });
				if (!user?.password) return null;
				const ok = await bcrypt.compare(credentials.password, user.password);
				return ok ? { id: user.id, email: user.email, name: user.name ?? undefined } : null;
			},
		}),
	],
	pages: {},
	session: { strategy: "database" },
	secret: process.env.NEXTAUTH_SECRET,
	callbacks: {
		session: async ({ session, user }) => {
			if (session.user) {
				(session.user as any).id = user.id;
			}
			return session;
		},
	},
};

// Export only options for usage in route handler and getServerSession
export default authOptions;