import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Content Command Tower',
  description: 'AI-powered content generation and automation system',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
