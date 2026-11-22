import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vansh Chauhan | Career Development Advisor & Performance Dashboard',
  description:
    'Neumorphic Professional 3D Portfolio and Monthly Admission Performance Dashboard for Vansh Chauhan, Career Development Advisor at College Vidya specializing in Online and Distance Learning (OLODL).',
  keywords: [
    'Vansh Chauhan',
    'College Vidya',
    'Career Development Advisor',
    'Student Enrollment',
    'OLODL Education Specialist',
    'Admission Performance Dashboard',
    'University Relations',
    'Uttaranchal University',
    'Lovely Professional University',
    'Online Manipal',
    'Amity Online',
    'NMIMS',
    'DPU Pune',
  ],
  authors: [{ name: 'Vansh Chauhan', url: 'https://www.linkedin.com/in/vansh-chauhan-bba-finance' }],
  openGraph: {
    title: 'Vansh Chauhan | Career Development Advisor & Performance Dashboard',
    description:
      'Connecting Students with the Right Education. Turning Opportunities into Admissions.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#eef2f7] text-slate-700 min-h-screen antialiased selection:bg-[#ff5858]/20 selection:text-[#ff5858]">
        {children}
      </body>
    </html>
  );
}
