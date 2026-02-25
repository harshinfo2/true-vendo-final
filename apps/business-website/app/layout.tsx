import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'True Vendo | Hyperlocal Delivery Platform',
  description: 'Fast, premium hyperlocal commerce delivery platform for modern cities.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pages = ['about', 'partner-with-us', 'careers', 'contact', 'privacy-policy', 'terms'];
  return <html lang="en"><body><header><Link href="/">True Vendo</Link>{pages.map((p)=><Link key={p} href={`/${p}`}>{p}</Link>)}</header>{children}</body></html>;
}
