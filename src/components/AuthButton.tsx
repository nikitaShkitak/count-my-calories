/** @format */
'use client';

import React from 'react';
import { signIn, signOut } from 'next-auth/react';
import { Session } from 'next-auth';

const AuthButton = ({ session }: { session: Session | null }) => {
  if (session) {
    return <button onClick={() => signOut()}>Sign out</button>;
  }

  return <button onClick={() => signIn()}>Sign in</button>;
};

export default AuthButton;
