'use client';

import { usePathname } from 'next/navigation';
import BackNavbar from './BackNavbar';
import ScrollNavbar from './ScrollNavbar';

export default function Navbar() {
  const pathname = usePathname();

  return pathname === '/' ? <ScrollNavbar /> : <BackNavbar />;
}