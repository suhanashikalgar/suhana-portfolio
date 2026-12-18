import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Suhana Shikalgar | AI/ML Engineer & Software Developer',
  description: 'Meet Suhana Shikalgar, an AI/ML engineer and software developer turning curious questions into thoughtful digital experiences.',
  openGraph: {
    title: 'Suhana Shikalgar | AI/ML Engineer & Creative Developer',
    description: 'Artificial intelligence, practical engineering and a little imagination.',
    type: 'website'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
