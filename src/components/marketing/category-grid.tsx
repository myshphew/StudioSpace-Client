"use client";

import Link from "next/link";
import { useLists } from "@/lib/lists";
import type { Category } from "@/lib/types";
import { LoadError } from "@/components/load-error";
import { SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { StudioImage } from "@/components/studio/studio-image";

const PHOTO = "relative h-56 overflow-hidden bg-quiet sm:h-80 lg:h-[400px]";

/** Every category in the database, in a dark room. Each one opens Explore already filtered. */
export function CategoryGrid() {
  const { categories, error, retry } = useLists();

  return (
    <section aria-labelledby="categories-heading" className="dark-section py-20 sm:py-24">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="categories-heading"
            title="What are you creating?"
            description="Every idea has its own setting. Find a space that fits yours."
          />
        </Reveal>

        {error ? (
          <div className="mt-12">
            <LoadError error={error} onRetry={retry} />
          </div>
        ) : (
          <ul
            className="mt-12 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-5 lg:gap-x-2"
            aria-busy={!categories}
          >
            {categories
              ? categories.map((category, i) => (
                  <Reveal as="li" key={category.id} delay={(i % 5) * 50}>
                    <CategoryLink category={category} />
                  </Reveal>
                ))
              : Array.from({ length: 5 }, (_, i) => (
                  <li key={i} aria-hidden>
                    <div className={PHOTO} />
                    <div className="skeleton mt-5 h-6 w-3/4" />
                    <div className="skeleton mt-2 h-4 w-full" />
                  </li>
                ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function CategoryLink({ category }: { category: Category }) {
  return (
    <Link href={`/studios?category=${category.id}`} className="group block outline-offset-4">
      <div className={PHOTO}>
        {/* The name is right below, so the photo needs no words of its own. */}
        <StudioImage
          src={category.image}
          alt=""
          sizes="(min-width: 1024px) 19vw, 46vw"
          className="object-cover transition-transform duration-500 ease-[var(--ease-standard)] group-hover:scale-[1.03]"
        />
      </div>
      <p className="type-card pt-5 text-ink underline-offset-4 group-hover:underline">
        {category.label}
      </p>
      <p className="mt-1 pr-3 text-[15px] leading-snug text-muted">{category.blurb}</p>
    </Link>
  );
}
