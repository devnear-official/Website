// The DevNear mark (public/logo/devnear-mark.png). Used by the navbar, footer, auth pages and the trust seal.
// Square image: `size` is both width and height.
export function LogoMark({ size = 36, className = 'shrink-0' }: { size?: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/logo/devnear-mark.png" width={size} height={size} alt="" aria-hidden="true" decoding="async" className={className} />;
}
