// One place to send product events. No analytics tool is installed yet:
// events go to window.dataLayer (if GTM/GA4 is added later) and fire a "dn:track" DOM event.
//
// Event names used on the homepage:
//   finder_problem_select   { problem }
//   finder_situation_select { situation, pick }
//   finder_plan_click       { problem, pick }
//   finder_tool_click       { tool }
//   finder_wall_pause       { paused }
//   toolbox_tab             { tab }
//   toolbox_toggle          { tool, on, how: press | arrow | close }

type Props = Record<string, string | number | boolean | undefined>;

export function track(event: string, props: Props = {}) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer?.push({ event, ...props });
  window.dispatchEvent(new CustomEvent('dn:track', { detail: { event, ...props } }));
}
