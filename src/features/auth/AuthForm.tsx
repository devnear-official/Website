// Simple auth form UI. Wire it to src/lib/auth when the backend is ready.
import Link from 'next/link';
import { Card, SMALL, btnClass } from '@/components/ui';

const INPUT =
  'h-12 w-full rounded-xl border-[1.5px] border-solid border-line-2 bg-surface-2 px-3.5 font-body text-[15px] text-ink focus:border-gold focus:outline-none';

export default function AuthForm({
  title,
  fields,
  submit,
  footer,
}: {
  title: string;
  fields: { name: string; label: string; type?: string }[];
  submit: string;
  footer?: { text: string; link: string; href: string }[];
}) {
  return (
    <Card>
      <h1 className="text-[26px] font-extrabold">{title}</h1>
      <form className="flex flex-col gap-3.5" action="#" method="post">
        {fields.map((f) => (
          <label key={f.name} className="flex flex-col gap-1.5 text-[14px] font-semibold text-ink">
            {f.label}
            <input name={f.name} type={f.type ?? 'text'} className={INPUT} required />
          </label>
        ))}
        <button type="submit" className={btnClass('gold', false, 'w-full')}>
          {submit}
        </button>
      </form>
      {footer?.map((f) => (
        <p key={f.href} className={SMALL}>
          {f.text} <Link href={f.href}>{f.link}</Link>
        </p>
      ))}
    </Card>
  );
}
