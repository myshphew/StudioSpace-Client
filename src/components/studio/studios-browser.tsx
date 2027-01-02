"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import useSWRInfinite from "swr/infinite";
import type { StudioList } from "@/lib/types";
import { SORT_OPTIONS, type SortValue } from "@/lib/constants";
import { useMedia, useToday } from "@/lib/hooks";
import { useLists } from "@/lib/lists";
import { formatDate, formatMoney, pluralize } from "@/lib/format";
import { EmptyState } from "@/components/empty-state";
import { LoadError } from "@/components/load-error";
import { StudioGrid } from "@/components/studio/studio-grid";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 12;
/** The right end of the price slider, which means any price. */
const ANY_PRICE = 150;

interface Filters {
  search: string;
  location: string;
  /** The id of a category, or "all". */
  category: string;
  maxPrice: number;
  minCapacity: number;
  minRating: number;
  amenities: string[];
  date: string;
  sort: SortValue;
}

/** Reads the filters from the page address. Anything unknown is ignored. */
function readFilters(address: string): Filters {
  const params = new URLSearchParams(address);
  const text = (name: string) => params.get(name) ?? "";
  const number = (name: string) => {
    const value = Number(params.get(name));
    return value > 0 && Number.isFinite(value) ? value : 0;
  };
  return {
    search: text("search").slice(0, 100),
    location: text("location").slice(0, 100),
    category: /^[a-z0-9-]{1,40}$/.test(text("category")) ? text("category") : "all",
    maxPrice: number("maxPrice") || ANY_PRICE,
    minCapacity: number("minCapacity"),
    minRating: Math.min(number("minRating"), 5),
    amenities: text("amenities").slice(0, 500).split(",").filter(Boolean),
    date: /^\d{4}-\d{2}-\d{2}$/.test(text("date")) ? text("date") : "",
    sort: SORT_OPTIONS.find((o) => o.value === params.get("sort"))?.value ?? "recommended",
  };
}

/** The same names work in the page address and in a request to the server. */
function toQuery(filters: Filters) {
  const params = new URLSearchParams();
  const add = (name: string, value: string | number) => {
    if (value) params.set(name, String(value));
  };
  add("search", filters.search.trim());
  add("location", filters.location.trim());
  add("category", filters.category === "all" ? "" : filters.category);
  add("maxPrice", filters.maxPrice >= ANY_PRICE ? "" : filters.maxPrice);
  add("minCapacity", filters.minCapacity);
  add("minRating", filters.minRating);
  add("amenities", filters.amenities.join(","));
  add("date", filters.date);
  add("sort", filters.sort === "recommended" ? "" : filters.sort);
  return params.toString();
}

/** Keeps typing smooth: the value is passed on once the person pauses. */
function useDraft<T>(value: T, commit: (value: T) => void) {
  const [draft, setDraft] = useState(value);
  const [last, setLast] = useState({ value, sent: value });

  // The address changed some other way, such as a category link in the footer.
  if (value !== last.value) {
    setLast({ value, sent: value });
    if (value !== last.sent) setDraft(value);
  }

  useEffect(() => {
    if (draft === last.sent) return;
    const timer = setTimeout(() => {
      setLast((l) => ({ ...l, sent: draft }));
      commit(draft);
    }, 300);
    return () => clearTimeout(timer);
  });

  return [draft, setDraft] as const;
}

const show = (query: string) =>
  window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);

// Reads the address again each time, so two quick changes don't undo each other.
const patch = (changes: Partial<Filters>) =>
  show(toQuery({ ...readFilters(window.location.search), ...changes }));

export function StudiosBrowser() {
  // The address holds the filters, so a search can be shared and survives a reload.
  const filters = readFilters(useSearchParams().toString());
  const query = toQuery(filters);

  const isPhone = useMedia("(width < 40rem)");
  const lists = useLists();
  // A shared link may contain something that is no longer in the list.
  const tags = [...new Set([...(lists.tags ?? []), ...filters.amenities])];
  const [panelOpen, setPanelOpen] = useState(false);
  const categoryRow = useRef<HTMLDivElement>(null);
  const results = useRef<HTMLParagraphElement>(null);
  const hasCategories = Boolean(lists.categories);

  // On a phone the row is wider than the screen, so bring the chosen one into view.
  useEffect(() => {
    const chosen = categoryRow.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (chosen) categoryRow.current!.scrollLeft = chosen.offsetLeft - 20;
  }, [filters.category, hasCategories]);

  const [search, setSearch] = useDraft(filters.search, (v) => patch({ search: v }));
  const [location, setLocation] = useDraft(filters.location, (v) => patch({ location: v }));
  const [maxPrice, setMaxPrice] = useDraft(filters.maxPrice, (v) => patch({ maxPrice: v }));

  const reset = () => {
    setSearch("");
    setLocation("");
    setMaxPrice(ANY_PRICE);
    show("");
  };

  const { data, error, isLoading, size, setSize, mutate } = useSWRInfinite<StudioList>(
    (index, previous: StudioList | null) =>
      previous && index >= previous.pages
        ? null
        : `/studios?${query ? `${query}&` : ""}limit=${PAGE_SIZE}&page=${index + 1}`,
    { keepPreviousData: true },
  );

  const studios = data?.flatMap((page) => page.studios);
  const total = data?.at(-1)?.total ?? 0;
  const loadingMore = Boolean(data) && size > (data?.length ?? 0);

  // The category has its own row, so it isn't counted here.
  const filterCount = [
    filters.location,
    filters.amenities.length > 0,
    filters.minCapacity,
    filters.minRating,
    filters.maxPrice < ANY_PRICE,
    filters.date,
  ].filter(Boolean).length;
  const onlyCategory = filters.category !== "all" && filterCount === 0 && !filters.search;

  // Closing the sheet isn't enough: the studios are still below the fold.
  const showResults = () => {
    setPanelOpen(false);
    results.current?.scrollIntoView({ block: "start" });
  };

  const fields = (
    <FilterFields
      filters={filters}
      tags={tags}
      isPhone={isPhone}
      location={location}
      onLocation={setLocation}
      maxPrice={maxPrice}
      onMaxPrice={setMaxPrice}
    />
  );

  return (
    <div className="flex flex-col gap-8 pb-24 pt-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search
            className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <Input
            type="search"
            value={search}
            maxLength={100}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Studio, area or equipment"
            className="h-[54px] pl-12"
            aria-label="Search studios, locations or keywords"
          />
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant={panelOpen || filterCount > 0 ? "dark" : "secondary"}
            size="lg"
            className="px-5"
            onClick={() => setPanelOpen((open) => !open)}
            aria-expanded={panelOpen}
          >
            <SlidersHorizontal className="size-4" aria-hidden />
            Filters
            {filterCount > 0 ? ` (${filterCount})` : null}
          </Button>
          <Select value={filters.sort} onValueChange={(v) => patch({ sort: v as SortValue })}>
            <SelectTrigger
              className="h-[54px] min-w-0 flex-1 lg:w-52 lg:flex-none"
              aria-label="Sort results"
            >
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {isPhone ? (
        <Sheet
          open={panelOpen}
          onOpenChange={setPanelOpen}
          title="Filters"
          footer={
            <>
              <Button variant="ghost" className="-ml-3 px-3" onClick={reset} disabled={!query}>
                Reset
              </Button>
              <Button className="flex-1" onClick={showResults}>
                {data && !error ? `Show ${pluralize(total, "Studio")}` : "Show Studios"}
              </Button>
            </>
          }
        >
          <div className="grid gap-x-3 gap-y-5 min-[360px]:grid-cols-2">{fields}</div>
        </Sheet>
      ) : panelOpen ? (
        <div className="grid gap-5 rounded-lg border border-line bg-surface p-5 sm:grid-cols-2 sm:p-7">
          {fields}
          <div className="flex items-center justify-end sm:col-span-2">
            <Button variant="ghost" onClick={reset} disabled={!query}>
              Reset Filters
            </Button>
          </div>
        </div>
      ) : null}

      <div
        ref={categoryRow}
        role="group"
        aria-label="Studio category"
        className="relative -mx-5 flex gap-7 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:gap-x-9 sm:gap-y-1 sm:px-0"
      >
        {[{ id: "all", label: "All spaces" }, ...(lists.categories ?? [])].map((tab) => {
          const isActive = filters.category === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => patch({ category: tab.id })}
              className={cn(
                "relative h-11 shrink-0 whitespace-nowrap font-display text-xl font-bold tracking-[-0.02em] transition-colors focus-visible:-outline-offset-2",
                isActive ? "line-mark text-ink" : "text-muted hover:text-ink",
              )}
            >
              {tab.label}
            </button>
          );
        })}
        {lists.categories || lists.error
          ? null
          : Array.from({ length: 5 }, (_, i) => (
              <span key={i} className="skeleton my-2 h-7 w-32 shrink-0" aria-hidden />
            ))}
      </div>

      {data ? (
        <p ref={results} className="-mt-2 scroll-mt-20 text-muted" role="status">
          {pluralize(total, "space")} to explore
          {filters.date ? `, free on ${formatDate(filters.date)}` : ""}
        </p>
      ) : null}

      {error && !isLoading ? (
        <LoadError error={error} onRetry={() => mutate()} />
      ) : studios?.length === 0 && !isLoading ? (
        onlyCategory ? (
          <EmptyState
            title="Nothing here just yet."
            description="We're still making room for more creative spaces in this category. Try exploring other spaces in the meantime."
            action={
              <Button asChild>
                <Link href="/studios">Explore All Studios</Link>
              </Button>
            }
          />
        ) : (
          <EmptyState
            title="No spaces found. Yet."
            description={
              filters.date
                ? "Nothing matches that is still free on this date. Try another day or fewer filters."
                : "We couldn't find a match for your search. Try changing your filters or exploring another location."
            }
            action={<Button onClick={reset}>Clear Filters</Button>}
          />
        )
      ) : (
        <div className={cn("transition-opacity", isLoading && data && "opacity-60")}>
          <StudioGrid studios={studios} placeholders={6} priority={3} />
          {studios && studios.length < total ? (
            <div className="mt-10 flex justify-center">
              <Button
                variant="secondary"
                onClick={() => setSize(size + 1)}
                disabled={loadingMore || isLoading}
              >
                {loadingMore ? "Loading more..." : "Show More Studios"}
              </Button>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

/**
 * Every filter, in the panel on large screens and in the sheet on phones. Both
 * show the same fields. Only the order differs, so that two short ones fit side
 * by side on a phone.
 */
function FilterFields({
  filters,
  tags,
  isPhone,
  location,
  onLocation,
  maxPrice,
  onMaxPrice,
}: {
  filters: Filters;
  tags: string[];
  isPhone: boolean;
  location: string;
  onLocation: (value: string) => void;
  maxPrice: number;
  onMaxPrice: (value: number) => void;
}) {
  const today = useToday();
  const priceName = maxPrice >= ANY_PRICE ? "Any price" : formatMoney(maxPrice);

  const capacityField = (
    <div className="flex min-w-0 flex-col gap-2">
      <Label htmlFor="filter-capacity">{isPhone ? "People" : "Minimum capacity"}</Label>
      <Select
        value={String(filters.minCapacity)}
        onValueChange={(v) => patch({ minCapacity: Number(v) })}
      >
        <SelectTrigger
          id="filter-capacity"
          aria-label={isPhone ? "People" : "Minimum capacity"}
        >
          {filters.minCapacity === 0 ? "Any size" : `${filters.minCapacity}+ people`}
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="0">Any size</SelectItem>
          {[5, 10, 15, 25].map((n) => (
            <SelectItem key={n} value={String(n)}>
              {n}+ people
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  const dateField = (
    <div className="flex min-w-0 flex-col gap-2">
      <Label htmlFor="filter-date">Available on</Label>
      <Input
        id="filter-date"
        type="date"
        // Date fields on an iPhone would otherwise be wider than half the sheet.
        className="min-w-0"
        value={filters.date}
        min={today || undefined}
        onChange={(e) => patch({ date: e.target.value })}
      />
    </div>
  );

  return (
    <>
      <div className="flex flex-col gap-2 min-[360px]:max-sm:col-span-2">
        <Label htmlFor="filter-location">Location</Label>
        <Input
          id="filter-location"
          value={location}
          maxLength={100}
          onChange={(e) => onLocation(e.target.value)}
          placeholder="Gulshan, Banani, Dhanmondi..."
        />
      </div>

      {isPhone ? dateField : capacityField}
      {isPhone ? capacityField : null}

      <div className="flex flex-col gap-2 min-[360px]:max-sm:col-span-2">
        <div className="flex items-baseline justify-between gap-4">
          <Label htmlFor="filter-price">Highest hourly rate</Label>
          <span className="text-[15px] font-semibold text-ink sm:hidden" aria-hidden>
            {priceName}
          </span>
        </div>
        <div className="flex h-8 items-center gap-3 sm:h-12">
          <input
            id="filter-price"
            type="range"
            min={10}
            max={ANY_PRICE}
            step={5}
            value={maxPrice}
            onChange={(e) => onMaxPrice(Number(e.target.value))}
            aria-valuetext={priceName}
            className="h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-line accent-ink"
          />
          <span className="hidden w-20 text-right text-[15px] font-semibold text-ink sm:block">
            {priceName}
          </span>
        </div>
      </div>

      {isPhone ? null : dateField}

      <div className="flex flex-col gap-2 min-[360px]:max-sm:col-span-2">
        <Label htmlFor="filter-rating">Minimum rating</Label>
        <Select
          value={String(filters.minRating)}
          onValueChange={(v) => patch({ minRating: Number(v) })}
        >
          <SelectTrigger id="filter-rating" aria-label="Minimum rating">
            {filters.minRating === 0 ? "Any rating" : `${filters.minRating}+ stars`}
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">Any rating</SelectItem>
            {["4", "4.5", "4.8"].map((n) => (
              <SelectItem key={n} value={n}>
                {n}+ stars
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {tags.length > 0 ? (
        <div className="min-[360px]:col-span-2">
          <p className="text-[15px] font-semibold text-ink">Amenities and equipment</p>
          <div
            className="mt-2 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by amenities and equipment"
          >
            {tags.map((tag) => {
              const active = filters.amenities.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    patch({
                      amenities: active
                        ? filters.amenities.filter((x) => x !== tag)
                        : [...filters.amenities, tag],
                    })
                  }
                  className={cn(
                    "min-h-10 rounded-full border px-4 text-[15px] transition-colors",
                    active
                      ? "border-ink bg-strong text-on-strong"
                      : "border-field text-ink hover:border-ink hover:bg-quiet",
                  )}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </>
  );
}
