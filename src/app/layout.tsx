import './globals.css';
import { Header } from '@/components/layout/header';

export const metadata = {
  title: 'RentMe - Property Sale & Rentals',
  description: 'Modern property marketplace built with Next.js',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container py-8">{children}</main>
      </body>
    </html>
  );
}
