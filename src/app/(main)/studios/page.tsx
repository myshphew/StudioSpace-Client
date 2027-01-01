import { Suspense } from "react";
import { PageHeader } from "@/components/section";
import { StudioGrid } from "@/components/studio/studio-grid";
import { StudiosBrowser } from "@/components/studio/studios-browser";

export const metadata = {
  title: "Explore Studios",
  description:
    "Browse creative spaces for photography, film, music, podcasts and everything in between.",
};

export default function ExploreStudiosPage() {
  return (
    <div className="container-page">
      <PageHeader title="Find a space to make something." />

      <Suspense fallback={<BrowseSkeleton />}>
        <StudiosBrowser />
      </Suspense>
    </div>
  );
}

function BrowseSkeleton() {
  return (
    <div className="flex flex-col gap-8 pb-24 pt-8" aria-busy="true">
      <div className="skeleton h-[54px] w-full rounded-sm" />
      <div className="skeleton h-11 w-full max-w-2xl rounded-sm" />
      <StudioGrid studios={undefined} placeholders={6} />
    </div>
  );
}
