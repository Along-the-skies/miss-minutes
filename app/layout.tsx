import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Miss Minutes | TVA Personal Terminal',
  description: 'A personal TVA-inspired AI companion.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
