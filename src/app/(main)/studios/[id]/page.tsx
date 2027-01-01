import { Suspense } from "react";
import { StudioDetails, StudioDetailsSkeleton } from "@/components/studio/studio-details";
import { loadStudio } from "@/lib/studio-api";

type Props = Pick<PageProps<"/studios/[id]">, "params">;

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const page = await loadStudio(id);
  if (!page) return { title: "Studio details" };
  return { title: page.studio.name, description: page.studio.tagline };
}

export default function Page({ params }: PageProps<"/studios/[id]">) {
  return (
    <Suspense fallback={<StudioDetailsSkeleton />}>
      <Details params={params} />
    </Suspense>
  );
}

async function Details({ params }: Props) {
  const { id } = await params;
  return <StudioDetails id={id} first={await loadStudio(id)} />;
}
