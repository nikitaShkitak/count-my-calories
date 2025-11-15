/** @format */

import React from 'react';
import Image from 'next/image';

const NotFoundPage = () => {
  return (
    <div className='h-screen flex items-center justify-center'>
      <div>
        <Image src={'/not-found.png'} alt='Not found image' width={500} height={500} />
      </div>
    </div>
  );
};

export default NotFoundPage;
