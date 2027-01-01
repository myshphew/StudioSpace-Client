import { Lamp } from "@/components/lamp";

/** The top of a page that has nothing to show: the lamp hangs there, switched off. */
export function DarkRoom({
  title,
  children,
  action,
}: {
  title: string;
  children: React.ReactNode;
  action: React.ReactNode;
}) {
  return (
    <div className="container-page flex flex-col items-center pb-24 text-center">
      <Lamp cord={24} className="w-36 sm:w-44" />
      <h1 className="type-page mt-12 max-w-2xl text-ink">{title}</h1>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-body">{children}</p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">{action}</div>
    </div>
  );
}
