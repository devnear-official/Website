import type { Metadata } from 'next';
import PageHeader from '@/components/shared/PageHeader';
import { BTN_ICON, Btn, Card, GRID, Icon, SMALL, Section, Tile } from '@/components/ui';
import { site } from '@/config/site';

export const metadata: Metadata = { title: 'Contact' };

export default function ContactPage() {
  const rows = [
    { icon: 'mail', label: 'Email', value: site.email },
    { icon: 'wa', label: 'WhatsApp', value: site.whatsapp },
    { icon: 'pin', label: 'Office', value: site.address },
  ];
  return (
    <main>
      <PageHeader
        eyebrow="Contact"
        title="Talk to a real person."
        lead="Bangla or English. We reply within a few hours on Bangladesh business days."
      >
        <Btn href="/#start">
          Plan my project <Icon id="arrow" className={BTN_ICON} />
        </Btn>
      </PageHeader>
      <Section>
        <div className={GRID.g3}>
          {rows.map((r) => (
            <Card key={r.label} className="!flex-row items-center !gap-3.5">
              <Tile icon={r.icon} />
              <span>
                <small className={SMALL}>{r.label}</small>
                <b className="block select-all text-[15px] text-ink">{r.value}</b>
              </span>
            </Card>
          ))}
        </div>
      </Section>
    </main>
  );
}
