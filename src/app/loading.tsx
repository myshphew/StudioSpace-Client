import { Lamp } from "@/components/lamp";

export default function Loading() {
  return (
    <div className="container-page min-h-dvh pb-24" role="status">
      <Lamp lit cord={18} className="w-28" glowClassName="lamp-on" />
      <p className="type-section mt-10 max-w-md text-ink">Finding your next space...</p>
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
        <div className="skeleton aspect-[4/5] w-full rounded-md" />
        <div className="skeleton aspect-[4/5] w-full rounded-md" />
        <div className="skeleton aspect-[4/5] w-full rounded-md" />
      </div>
    </div>
  );
}
