import Link from 'next/link';
import { btnClass } from '@/components/ui';

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center gap-4 p-6 text-center">
      <span className="font-mono text-[14px] text-muted">$ cd ./this-page</span>
      <h1 className="text-[clamp(36px,5vw,56px)] font-extrabold">404 · Page not found</h1>
      <p className="text-[17px] text-body">This page doesn’t exist (yet). Let’s get you back.</p>
      <Link href="/" className={btnClass('gold')}>
        Go to homepage
      </Link>
    </main>
  );
}
