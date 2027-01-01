"use client";

import { useState } from "react";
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

/** Hero search — location, studio type and date hand off to /studios. */
export function SearchBar() {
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
      className="grid overflow-hidden rounded-lg border border-line bg-surface shadow-dropdown sm:grid-cols-3 lg:grid-cols-[1.2fr_1.2fr_1fr_auto]"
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
