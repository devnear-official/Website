'use client';
import { btnClass } from '@/components/ui';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-[clamp(32px,4vw,48px)] font-extrabold">Something went wrong.</h1>
      <p className="text-[17px] text-body">Please try again. If it keeps happening, message us on WhatsApp.</p>
      <button type="button" onClick={reset} className={btnClass('gold')}>
        Try again
      </button>
    </main>
  );
}
