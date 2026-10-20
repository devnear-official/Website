// Section 5b · Powerful Tools — the tools DevNear builds with, shown as vertical switches.
// Press a tool: its logo rolls down like a switch knob and "why we use it" appears.
// Data: src/content/toolbox.ts · Components: ../components/toolbox/*

import { Eyebrow, H2, Lead } from '@/components/ui';
import ToolboxExperience from '../components/toolbox/ToolboxLazy';

export default function PowerfulTools() {
  return (
    <section
      id="tools"
      aria-labelledby="tools-title"
      className="relative overflow-hidden border-0 border-t border-solid border-line bg-bg py-[104px] transition-colors duration-[600ms] max-sm:py-[72px]"
    >
      {/* faint dot grid, fading out at the edges */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--line-2)_1px,transparent_1.4px)] bg-[length:22px_22px] opacity-70 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
      <div className="relative mx-auto flex max-w-[1240px] flex-col gap-10 px-6 max-sm:px-4">
        <div className="mx-auto flex max-w-[720px] flex-col items-center gap-3.5 text-center">
          <Eyebrow>Powerful tools</Eyebrow>
          <H2><span id="tools-title">The tools behind every DevNear build</span></H2>
          <span aria-hidden="true" className="h-[3px] w-[120px] rounded-full bg-[linear-gradient(90deg,var(--gold),var(--grass))]" />
          <Lead className="mx-auto">Websites, apps, AI and IoT each need different tools. Switch one on to see why it’s in our projects.</Lead>
        </div>
        <ToolboxExperience />
      </div>
    </section>
  );
}
