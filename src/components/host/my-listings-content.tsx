"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarCheck, Eye, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import useSWR from "swr";
import type { StudioSummary } from "@/lib/types";
import { formatMoney, pluralize } from "@/lib/format";
import { EmptyState } from "@/components/empty-state";
import { Lamp } from "@/components/lamp";
import { LoadError } from "@/components/load-error";
import { DeleteStudioDialog, useStatusChange } from "@/components/host/studio-actions";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ListingStatusBadge } from "@/components/status";
import { StudioImage } from "@/components/studio/studio-image";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "draft", label: "Drafts" },
  { value: "active", label: "Active" },
  { value: "paused", label: "Paused" },
  { value: "archived", label: "Archived" },
] as const;

type FilterValue = (typeof FILTERS)[number]["value"];

export function MyListingsContent() {
  const { data, error, mutate } = useSWR<{ studios: StudioSummary[] }>("/studios/mine");
  const [filter, setFilter] = useState<FilterValue>("all");

  if (!data) {
    if (error) return <LoadError error={error} onRetry={() => mutate()} />;
    return <ListSkeleton />;
  }

  const studios = data.studios;
  const visible = filter === "all" ? studios : studios.filter((s) => s.status === filter);
  const waiting = studios.reduce((sum, studio) => sum + (studio.waiting ?? 0), 0);

  return (
    <div className="flex flex-col gap-10">
      {waiting > 0 ? (
        <Link
          href="/my-listings/requests"
          className="group flex flex-wrap items-center gap-4 rounded-md border border-line bg-surface px-5 py-4 transition-colors hover:border-ink"
        >
          <Lamp className="w-6" />
          <span className="text-[15px] text-body">
            <strong className="font-semibold text-ink">{waiting}</strong> booking{" "}
            {waiting === 1 ? "request is" : "requests are"} waiting for your answer
          </span>
          <span className="text-[15px] font-semibold text-ink underline underline-offset-4 group-hover:no-underline">
            Review requests
          </span>
        </Link>
      ) : null}

      <Tabs value={filter} onValueChange={(v) => setFilter(v as FilterValue)}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <TabsList className="min-w-0">
            {FILTERS.map((f) => (
              <TabsTrigger key={f.value} value={f.value}>
                {f.label}
                <span className="ml-1.5 font-sans text-sm font-medium tracking-normal text-muted">
                  {f.value === "all"
                    ? studios.length
                    : studios.filter((s) => s.status === f.value).length}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
          <Button asChild size="sm" className="self-start sm:hidden">
            <Link href="/add-studio">Add New Studio</Link>
          </Button>
        </div>

        <TabsContent value={filter} forceMount>
          {studios.length === 0 ? (
            <EmptyState
              title="No studios yet."
              description="Your first studio starts with five short steps. Add it, review it, then publish when it feels right."
              action={
                <Button asChild>
                  <Link href="/add-studio">Add New Studio</Link>
                </Button>
              }
            />
          ) : visible.length === 0 ? (
            <EmptyState
              title="Nothing in this state."
              description="None of your studios match this filter right now."
              action={
                <Button variant="secondary" onClick={() => setFilter("all")}>
                  Show All
                </Button>
              }
            />
          ) : (
            <ul className="flex flex-col gap-4">
              {visible.map((studio) => (
                <ListingRow key={studio.id} studio={studio} refresh={() => mutate()} />
              ))}
            </ul>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function ListingRow({
  studio,
  refresh,
}: {
  studio: StudioSummary;
  refresh: () => Promise<unknown>;
}) {
  const [deleting, setDeleting] = useState(false);
  const { change, busy } = useStatusChange(refresh);
  const { id, name, status } = studio;
  const publishLabel = { draft: "Publish", paused: "Reopen", archived: "Restore", active: null }[status];

  return (
    <li className="flex flex-col gap-5 rounded-md border border-line bg-surface p-4 sm:p-5 lg:flex-row lg:items-center lg:gap-6">
      <div className="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <Link
          href={`/studios/${id}`}
          tabIndex={-1}
          aria-hidden
          className="relative aspect-[4/3] overflow-hidden rounded-sm bg-quiet sm:aspect-auto sm:size-24 sm:shrink-0"
        >
          <StudioImage
            src={studio.image}
            alt=""
            sizes="(min-width: 640px) 120px, 92vw"
            className="object-cover"
          />
        </Link>

        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/studios/${id}`}
              className="min-w-0 break-words font-display text-lg font-bold tracking-[-0.025em] text-ink underline-offset-4 hover:underline"
            >
              {name}
            </Link>
            <ListingStatusBadge status={status} />
            {studio.waiting ? (
              <Link
                href={`/my-listings/${id}/bookings`}
                className="text-sm font-medium text-ink underline underline-offset-4"
              >
                {pluralize(studio.waiting, "request")} waiting
              </Link>
            ) : null}
          </div>
          <p className="text-[15px] text-body">
            {[studio.area, studio.city].filter(Boolean).join(", ")} ·{" "}
            {pluralize(studio.capacity, "person", "people")}
          </p>
          <p className="text-sm text-muted">
            {formatMoney(studio.hourlyRate)} / hr
            {studio.securityDeposit > 0 ? ` · deposit ${formatMoney(studio.securityDeposit)}` : ""}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2.5">
        {publishLabel ? (
          <Button variant="dark" size="sm" disabled={busy} onClick={() => change(studio, "active")}>
            {publishLabel}
          </Button>
        ) : null}
        <Button asChild variant="secondary" size="sm">
          <Link href={`/studios/edit/${id}`} aria-label={`Update ${name}`}>
            <Pencil className="size-4" aria-hidden />
            Update
          </Link>
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="text-error"
          aria-label={`Delete ${name}`}
          onClick={() => setDeleting(true)}
        >
          <Trash2 className="size-4" aria-hidden />
          Delete
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" size="icon" aria-label={`More actions for ${name}`}>
              <MoreHorizontal className="size-4" aria-hidden />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href={`/studios/${id}`}>
                <Eye className="size-4 text-muted" aria-hidden />
                View page
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/my-listings/${id}/bookings`}>
                <CalendarCheck className="size-4 text-muted" aria-hidden />
                Bookings
              </Link>
            </DropdownMenuItem>
            {status === "active" ? (
              <DropdownMenuItem disabled={busy} onSelect={() => change(studio, "paused")}>
                Pause studio
              </DropdownMenuItem>
            ) : null}
            {status === "active" || status === "paused" ? (
              <DropdownMenuItem disabled={busy} onSelect={() => change(studio, "archived")}>
                Archive studio
              </DropdownMenuItem>
            ) : null}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <DeleteStudioDialog
        studio={studio}
        open={deleting}
        onOpenChange={setDeleting}
        onDeleted={refresh}
      />
    </li>
  );
}

function ListSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true">
      <div className="skeleton mb-6 h-10 w-full max-w-md" />
      <div className="skeleton h-32 w-full rounded-md" />
      <div className="skeleton h-32 w-full rounded-md" />
    </div>
  );
}
