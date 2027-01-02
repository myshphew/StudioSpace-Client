"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToday } from "@/lib/hooks";
import { useLists } from "@/lib/lists";

/** The search on the home page. Both versions open Explore with the answers filled in. */
export function HeroSearch() {
  return (
    <>
      <PhoneSearch />
      <SearchBar />
    </>
  );
}

/** Short names, so that most types fit on a phone. Any other type keeps its own. */
const SHORT_NAME: Record<string, string> = {
  photography: "Photo",
  film: "Film",
  podcast: "Podcast",
  music: "Music",
  art: "Art",
};

/** On phones: an area, or one tap on a studio type. The date is in Explore's filters. */
function PhoneSearch() {
  const router = useRouter();
  const { categories } = useLists();
  const [location, setLocation] = useState("");

  const addressFor = (category?: string) => {
    const params = new URLSearchParams();
    if (location.trim()) params.set("location", location.trim());
    if (category) params.set("category", category);
    return params.size > 0 ? `/studios?${params}` : "/studios";
  };

  return (
    <div className="flex flex-col gap-3.5 sm:hidden">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          router.push(addressFor());
        }}
        aria-label="Find spaces by area"
        className="flex items-center rounded-lg border border-line bg-surface p-2 shadow-dropdown has-[input:focus]:shadow-[inset_0_0_0_2px_var(--color-ink)]"
      >
        <Input
          type="search"
          value={location}
          maxLength={100}
          enterKeyHint="search"
          onChange={(e) => setLocation(e.target.value)}
          placeholder="City or area"
          aria-label="City or area"
          className="min-w-0 flex-1 border-0 bg-transparent px-3"
        />
        <Button type="submit" className="w-[54px] px-0" aria-label="Find Spaces">
          <Search className="size-5" aria-hidden />
        </Button>
      </form>
      <ul
        aria-label="Studio types"
        className="-mx-5 flex min-h-10 gap-2 overflow-x-auto px-5 [scrollbar-width:none]"
      >
        {categories?.map((category) => (
          <li key={category.id} className="shrink-0">
            <Link
              href={addressFor(category.id)}
              className="flex h-10 items-center rounded-full border border-field bg-surface px-4 text-[15px] text-ink transition-colors hover:border-ink hover:bg-quiet focus-visible:-outline-offset-2"
            >
              {SHORT_NAME[category.id] ?? category.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** From tablets up: location, studio type and date. */
function SearchBar() {
  const router = useRouter();
  const today = useToday();
  const { categories } = useLists();
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState<string>("");
  const [date, setDate] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location.trim()) params.set("location", location.trim());
    if (category && category !== "all") params.set("category", category);
    if (date) params.set("date", date);
    router.push(params.size > 0 ? `/studios?${params}` : "/studios");
  };

  return (
    <form
      onSubmit={submit}
      aria-label="Find spaces"
      className="hidden overflow-hidden rounded-lg border border-line bg-surface shadow-dropdown sm:grid sm:grid-cols-3 lg:grid-cols-[1.2fr_1.2fr_1fr_auto]"
    >
      <SearchField label="Location" htmlFor="search-location">
        <Input
          id="search-location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="City or area"
          className={CONTROL}
        />
      </SearchField>

      <SearchField label="Studio type" htmlFor="search-type">
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger id="search-type" className={CONTROL}>
            <SelectValue placeholder="All creative spaces" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All creative spaces</SelectItem>
            {categories?.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </SearchField>

      <SearchField label="Date" htmlFor="search-date">
        <Input
          id="search-date"
          type="date"
          value={date}
          min={today || undefined}
          onChange={(e) => setDate(e.target.value)}
          className={CONTROL}
        />
      </SearchField>

      <div className="flex items-center p-3 sm:col-span-3 lg:col-span-1">
        <Button type="submit" size="lg" className="w-full lg:h-full lg:w-auto">
          <Search className="size-[18px]" aria-hidden />
          Find Spaces
        </Button>
      </div>
    </form>
  );
}

// The whole box shows the focus outline, so the control itself stays bare.
const CONTROL = "h-11 rounded-none border-0 bg-transparent px-5 pb-3 pt-0 sm:text-base";

function SearchField({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 border-b border-line pt-3.5 focus-within:shadow-[inset_0_0_0_2px_var(--color-ink)] sm:border-r lg:border-b-0">
      <label htmlFor={htmlFor} className="block px-5 text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}
