/** @format */

import { GetServerSidePropsContext, NextApiRequest, NextApiResponse } from 'next';
import NextAuth, { getServerSession } from 'next-auth';
import { authOptions } from '@/config/authOptions';

export const auth = (
  ...args: [GetServerSidePropsContext['req'], GetServerSidePropsContext['res']] | [NextApiRequest, NextApiResponse] | []
) => {
  return getServerSession(...args, authOptions);
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
