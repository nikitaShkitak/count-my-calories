/** @format */

import { getServerSession } from 'next-auth';

import AuthButton from '@/components/AuthButton';
import { authOptions } from '@/config/authOptions';

export default async function Home() {
  const session = await getServerSession(authOptions);

  return (
    <>
      <AuthButton session={session} />
      <pre>{JSON.stringify(session, null, 2)}</pre>
    </>
  );
}
