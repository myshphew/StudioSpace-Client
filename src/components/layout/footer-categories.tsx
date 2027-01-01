"use client";

import Link from "next/link";
import { useLists } from "@/lib/lists";

/** The footer's links to each category. */
export function FooterCategories({ className }: { className: string }) {
  const { categories, error } = useLists();

  if (!categories && !error) {
    return Array.from({ length: 5 }, (_, i) => (
      <li key={i} className="skeleton h-5 w-28" aria-hidden />
    ));
  }
  return (categories ?? []).length > 0 ? (
    categories!.map((category) => (
      <li key={category.id}>
        <Link href={`/studios?category=${category.id}`} className={className}>
          {category.label}
        </Link>
      </li>
    ))
  ) : (
    <li>
      <Link href="/studios" className={className}>
        All categories
      </Link>
    </li>
  );
}
