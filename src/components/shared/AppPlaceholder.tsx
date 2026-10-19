// Placeholder screen inside the portal/admin until the real screen is built.
import { Card, H4, LIST, Li, SMALL } from '@/components/ui';

export default function AppPlaceholder({ title, plan }: { title: string; plan: string[] }) {
  return (
    <div className="flex max-w-[860px] flex-col gap-6">
      <h1 className="text-[32px] font-extrabold">{title}</h1>
      <Card>
        <b className={H4}>Planned for this screen</b>
        <p className={SMALL}>Data comes from src/lib/db once the backend is connected.</p>
        <ul className={LIST}>
          {plan.map((p) => (
            <Li key={p}>{p}</Li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

