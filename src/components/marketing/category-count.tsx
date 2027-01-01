"use client";

import { useLists } from "@/lib/lists";

/** How many kinds of space there are right now. */
export function CategoryCount() {
  const { categories } = useLists();
  return categories ? categories.length : "–";
}
