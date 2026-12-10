import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import Header from '@/components/Header/Header';
import TanStackProvider from '@/components/TanStackProvider/TanStackProvider';
import './globals.css';

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'RentalCar — Find your perfect rental car',
    template: '%s | RentalCar',
  },
  description: 'Reliable and budget-friendly car rentals for any journey.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <TanStackProvider>
          <Header />
          {children}
        </TanStackProvider>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 5000,
            style: { fontFamily: 'inherit', color: 'var(--color-main)' },
            success: { iconTheme: { primary: '#00aad4', secondary: '#ffffff' } },
          }}
        />
      </body>
    </html>
  );
}
