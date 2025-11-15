/** @format */

import { prisma } from '@/prisma';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { NextAuthOptions } from 'next-auth';
import GithubProvider from 'next-auth/providers/github';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';

export const authOptions: NextAuthOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID as string,
      clientSecret: process.env.GITHUB_SECRET as string,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID as string,
      clientSecret: process.env.GOOGLE_SECRET as string,
    }),

    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },

      async authorize(credentials) {
        if (!credentials) return null;

        const { email, password } = credentials;

        const lookupUser = await prisma.user.findFirst({
          where: {
            email,
          },
        });

        if (lookupUser) {
          const lookupAccount = await prisma.account.findFirst({
            where: {
              userId: lookupUser.id,
            },
          });

          if (!lookupAccount) return null;
          if (lookupAccount?.password === password) return lookupUser;
        }

        return null;
      },
    }),
  ],

  adapter: PrismaAdapter(prisma),

  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      console.log(credentials, account, user);
      return true;
    },
  },
};
