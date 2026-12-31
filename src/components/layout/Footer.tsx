// Site footer — shown on every marketing page (see app/(marketing)/layout.tsx).

import Link from 'next/link';
import { BTN_ICON, Icon, SMALL, WRAP, btnClass, cx } from '@/components/ui';
import { FOOTER_COLUMNS, SOCIAL } from '@/config/nav';
import { siFacebook, siGithub, siLinkedin, siYoutube } from 'simple-icons';
import { site, whatsappHref } from '@/config/site';
import { LogoMark } from './LogoMark';

const BRAND_PATH: Record<string, string> = {
  LinkedIn: siLinkedin.path,
  GitHub: siGithub.path,
  Facebook: siFacebook.path,
  YouTube: siYoutube.path,
};

export default function Footer() {
  return (
    <footer className="border-0 border-t border-solid border-line bg-surface pb-8 pt-14 transition-colors duration-[600ms]">
      <div className={WRAP}>
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex max-w-[320px] flex-col gap-4">
            <Link href="/" className="flex items-center gap-2.5 text-ink no-underline">
              <LogoMark size={40} />
              <span>
                <b className="block font-display text-[21px] font-extrabold leading-none tracking-[-0.03em]">{site.name}</b>
                <small className="mt-[3px] block whitespace-nowrap text-[10.5px] text-muted max-sm:hidden">{site.tagline}</small>
              </span>
            </Link>
            <p className={SMALL}>Software, mobile and AI for businesses in Bangladesh — from your first idea to long after launch.</p>
            <div className="flex gap-2">
              {SOCIAL.map(([label, , href]) => (
                <a key={label} href={href} aria-label={label} className="flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-solid border-line text-ink no-underline transition-colors hover:border-gold hover:text-gold-text">
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true"><path d={BRAND_PATH[label]} /></svg>
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-14">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-2.5">
                <h4 className="text-[14.5px]">{col.title}</h4>
                {col.links.map(([label, href]) => (
                  <Link key={label} href={href} className="text-[14px] text-muted no-underline hover:text-ink">{label}</Link>
                ))}
              </div>
            ))}
            <div className="flex flex-col gap-2.5">
              <h4 className="text-[14.5px]">Get in touch</h4>
              <a href={`mailto:${site.email}`} className={cx(SMALL, 'no-underline hover:text-ink')}>{site.email}</a>
              <a href={whatsappHref('Hi DevNear! I’d like to talk about a project.')} target="_blank" rel="noopener noreferrer" className={btnClass('gold', true)}>Let’s Talk <Icon id="arrow" className={BTN_ICON} /></a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-3 border-0 border-t border-solid border-line pt-[22px] text-[13px] text-muted">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span className="flex gap-[22px]">
            <Link href="/legal/privacy" className="text-inherit">Privacy Policy</Link>
            <Link href="/legal/terms" className="text-inherit">Terms of Service</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
