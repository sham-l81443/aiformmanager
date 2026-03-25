import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ShopApp Voice System',
  description: 'Voice powered shop entry system'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>
          <div className="container">{children}</div>
        </main>
      </body>
    </html>
  );
}
