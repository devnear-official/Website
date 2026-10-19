// Day / night mode. The page follows the visitor's local clock (6am–6pm = day) unless they pick one.
// - <html data-mode="day|night"> drives the colours (see src/styles/tokens.css)
// - fires window event "dn:mode" (detail: 'day' | 'night') whenever it changes
// - listens for "dn:setmode" (detail: 'auto' | 'day' | 'night') from the navbar toggle

export type ModePref = 'auto' | 'day' | 'night';
export type Mode = 'day' | 'night';

const KEY = 'dn-mode';

export function getModePref(): ModePref {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '"auto"');
    return v === 'day' || v === 'night' ? v : 'auto';
  } catch {
    return 'auto';
  }
}

export function resolveMode(pref: ModePref = getModePref()): Mode {
  if (pref !== 'auto') return pref;
  const h = new Date().getHours();
  return h >= 6 && h < 18 ? 'day' : 'night';
}

export function applyMode() {
  const m = resolveMode();
  document.documentElement.setAttribute('data-mode', m);
  window.dispatchEvent(new CustomEvent('dn:mode', { detail: m }));
}

export function setModePref(p: ModePref) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* private mode */
  }
  applyMode();
}

let started = false;
/** Call once on the client (ModeController does this for every page). */
export function startMode() {
  if (started) return;
  started = true;
  window.addEventListener('dn:setmode', (e) => setModePref((e as CustomEvent<ModePref>).detail));
  applyMode();
  setInterval(applyMode, 60_000);
}

/** Inline script for <head>: sets the mode before first paint so there is no flash. */
export const MODE_BOOT_SCRIPT = `try{var p=JSON.parse(localStorage.getItem('${KEY}')||'"auto"');var h=new Date().getHours();var m=(p==='day'||p==='night')?p:((h>=6&&h<18)?'day':'night');document.documentElement.setAttribute('data-mode',m);}catch(e){}`;
