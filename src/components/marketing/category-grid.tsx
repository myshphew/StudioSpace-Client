"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLists } from "@/lib/lists";
import type { Category } from "@/lib/types";
import { LoadError } from "@/components/load-error";
import { Eyebrow } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { StudioImage } from "@/components/studio/studio-image";

/** Every category in the database, with its photo. */
export function CategoryGrid() {
  const { categories, error, retry } = useLists();

  return (
    <section aria-labelledby="categories-heading" className="container-page">
      <Reveal className="mb-10 flex flex-col gap-4">
        <Eyebrow>Find your creative space</Eyebrow>
        <h2
          id="categories-heading"
          className="max-w-xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-ink sm:text-5xl"
        >
          What are you creating?
        </h2>
        <p className="max-w-md text-base text-body">
          Every idea has its own setting. Find a space that fits yours.
        </p>
      </Reveal>

      {error ? (
        <LoadError error={error} onRetry={retry} />
      ) : (
        <ul
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5"
          aria-busy={!categories}
        >
          {categories
            ? categories.map((category, i) => (
                <Reveal as="li" key={category.id} delay={(i % 5) * 50}>
                  <CategoryCard category={category} />
                </Reveal>
              ))
            : Array.from({ length: 5 }, (_, i) => <CategorySkeleton key={i} />)}
        </ul>
      )}

      <Link
        href="/studios"
        className="link-underline mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:underline"
      >
        Browse Categories
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </section>
  );
}

function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/studios?category=${category.id}`}
      className="group block h-full overflow-hidden rounded-md border border-line bg-surface outline-offset-4 transition-shadow duration-300 hover:shadow-card focus-visible:outline-2"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-quiet">
        <StudioImage
          src={category.image}
          alt={category.imageAlt}
          sizes="(min-width: 1024px) 19vw, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition-transform duration-500 ease-[var(--ease-standard)] group-hover:scale-[1.03]"
        />
        <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-surface/90 text-ink opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100">
          <ArrowRight className="size-4" aria-hidden />
        </span>
      </div>
      <div className="flex flex-col gap-1 p-4">
        <p className="font-display text-base font-bold tracking-[-0.025em] text-ink">
          {category.label}
        </p>
        <p className="text-[13px] leading-snug text-muted">{category.blurb}</p>
      </div>
    </Link>
  );
}

function CategorySkeleton() {
  return (
    <li className="overflow-hidden rounded-md border border-line bg-surface">
      <div className="skeleton aspect-[4/5] w-full rounded-none" />
      <div className="flex flex-col gap-2 p-4">
        <div className="skeleton h-5 w-3/4" />
        <div className="skeleton h-4 w-full" />
      </div>
    </li>
  );
}
