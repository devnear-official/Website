import type { ReactNode } from 'react';
import { Card, GRID, Tile, type Tone } from '@/components/ui';

export type FeatureItem = { icon: string; tone: Tone; title: string; text: ReactNode };

/** Small icon cards used by "Built for Bangladesh" and "Tech & quality". */
export function FeatureCards({ items }: { items: FeatureItem[] }) {
  return (
    <div className={GRID.g3}>
      {items.map((b) => (
        <Card key={b.title} lift className="!gap-3">
          <Tile icon={b.icon} tone={b.tone} />
          <h3 className="text-[17.5px]">{b.title}</h3>
          <p className="text-[14px] text-muted">{b.text}</p>
        </Card>
      ))}
    </div>
  );
}

