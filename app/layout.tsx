import "./globals.css";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Lato } from "next/font/google"
import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Florencio Varela Ward | Sacrament Meetings Planner',
    template: '%s | Sacrament Meetings',
  },
  description:
    'An app to record and plan sacrament meetings.',
  metadataBase: new URL('https://sacrament-meetings-one-rho.vercel.app/'),
};

const fontLato = Lato({
  subsets: ['latin'],
  weight: ['400', '700']
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body className={`${fontLato.className} flex min-h-screen flex-col`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
    </ClerkProvider>
  );
}