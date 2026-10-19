export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center font-mono text-[14px] text-muted" role="status">
      loading
      <span className="ml-0.5 inline-block h-4 w-2 animate-blink bg-gold" />
    </div>
  );
}
