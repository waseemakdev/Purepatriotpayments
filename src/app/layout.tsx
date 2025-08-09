import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { ContactModalProvider } from '@/context/contact-modal-context';
import ContactModal from '@/components/contact-modal';

export const metadata: Metadata = {
  title: 'Pure Patriot Payments',
  description: 'Simplified Payments, Amplified Savings.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased" suppressHydrationWarning>
        <ContactModalProvider>
          <main>{children}</main>
          <ContactModal />
          <Toaster />
        </ContactModalProvider>
      </body>
    </html>
  );
}
