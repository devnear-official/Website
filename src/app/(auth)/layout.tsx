import Link from 'next/link';
import { LogoMark } from '@/components/layout/LogoMark';

// Centered card for login / register / password reset.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[image:var(--hero-glow)] p-6">
      <Link href="/" className="flex items-center gap-2.5 text-ink no-underline">
        <LogoMark />
        <b className="font-mono text-[19px] font-bold tracking-[-0.04em]">devnear_</b>
      </Link>
      <div className="w-full max-w-[420px]">{children}</div>
    </main>
  );
}
