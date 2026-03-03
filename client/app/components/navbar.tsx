/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import Link from 'next/link';
import React, { useEffect, useState } from 'react';

const Navbar = () => {
  const [activeHash, setActiveHash] = useState(
    typeof window !== 'undefined' ? window.location.hash : ''
  );

  const handleHashChange = () => {
    setActiveHash(window.location.hash);
  };
  useEffect(() => {
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const linkClass = (hash: any) =>
    `duration-300 cursor-pointer
     hover:text-third hover:text-2xl
     ${activeHash === hash ? 'text-third text-2xl' : ''}`;
  console.log(activeHash);

  return (
    <div className="fixed z-50 left-2/4 backdrop-blur-2xl -translate-x-2/4 top-5 md:top-10 w-11/12 md:w-2/4 lg:w-1/4 p-4 bg-white/30 border-white border rounded-2xl shadow-lg">
      <ul className="flex justify-between">
        <li>
          <Link href="#home" onClick={handleHashChange} className={linkClass('#home')}>
            Home
          </Link>
        </li>
        {/* <li>
          <Link href="#about" onClick={handleHashChange} className={linkClass('#about')}>
            About
          </Link>
        </li> */}
        <li>
          <Link href="#portfolio" onClick={handleHashChange} className={linkClass('#portfolio')}>
            Portfolio
          </Link>
        </li>
        <li>
          <Link href="#contact" onClick={handleHashChange} className={linkClass('#contact')}>
            Contact
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
