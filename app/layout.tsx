import './globals.css';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import logo from './images/Veyrion Shield Orbit Logo.png';

export const metadata: Metadata = {
  title: 'Veyrion | Protect People. Empower Trust.',
  description: 'Seven cybersecurity and resilience prototypes by CUB Cyber Security Club.',
  icons: { icon: logo.src },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
