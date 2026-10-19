// Placeholder body for pages that are planned but not designed yet.
// Lists what the page will contain so the team can build it section by section.
import { BTN_ICON, Btn, Card, H4, Icon, LIST, Li, SMALL, Section } from '@/components/ui';

export default function ComingSoon({ plan, note }: { plan: string[]; note?: string }) {
  return (
    <Section>
      <Card className="max-w-[720px]">
        <b className={H4}>This page is being designed</b>
        <p className={SMALL}>{note ?? 'Planned sections:'}</p>
        <ul className={LIST}>
          {plan.map((p) => (
            <Li key={p}>{p}</Li>
          ))}
        </ul>
        <Btn href="/#start" className="self-start">
          Start Your Project <Icon id="arrow" className={BTN_ICON} />
        </Btn>
      </Card>
    </Section>
  );
}
