export default function AnnouncementBar() {
  return (
    <div
      role="region"
      aria-label="Store announcement"
      className="border-b border-steel/20 bg-charcoal px-4 py-2 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-steel"
    >
      Free shipping on orders above <span className="text-bone font-semibold">₹1,999</span>{' '}
      <span className="mx-2 text-steel/40">|</span> Easy 7-day returns
    </div>
  );
}
