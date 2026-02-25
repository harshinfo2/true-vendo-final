import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const links = ['dashboard', 'users', 'shops', 'riders', 'orders', 'commission', 'analytics'];
  return (
    <html lang="en">
      <body>
        <aside className="sidebar">{links.map((l) => <Link key={l} href={`/${l}`}>{l}</Link>)}</aside>
        <main>{children}</main>
      </body>
    </html>
  );
}
