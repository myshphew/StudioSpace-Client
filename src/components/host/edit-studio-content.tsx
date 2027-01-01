"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import useSWR from "swr";
import { api, ApiError, errorMessage } from "@/lib/api";
import { LISTING_STATUS_META } from "@/lib/constants";
import { refreshStudios } from "@/lib/refresh";
import type { ListingStatus, Studio, StudioPage } from "@/lib/types";
import {
  checkForm,
  formFrom,
  toRequest,
  type FormErrors,
  type StudioForm,
} from "@/lib/studio-form";
import { useSession } from "@/lib/auth/session";
import { useStatusChange } from "@/components/host/studio-actions";
import {
  AvailabilityFields,
  BasicsFields,
  PhotosFields,
  PricingFields,
} from "@/components/host/studio-fields";
import { LoadError } from "@/components/load-error";
import { ListingStatusBadge } from "@/components/status";
import { Button } from "@/components/ui/button";

const SECTIONS = [
  { title: "The basics", Fields: BasicsFields },
  { title: "Pricing", Fields: PricingFields },
  { title: "Photos, equipment and amenities", Fields: PhotosFields },
  { title: "Availability", Fields: AvailabilityFields },
];

export function EditStudioContent() {
  const { user } = useSession();
  const { id } = useParams<{ id: string }>();
  const { data, error, mutate } = useSWR<StudioPage>(`/studios/${encodeURIComponent(id)}`);
  const { change, busy } = useStatusChange(() => mutate());

  const missing = error instanceof ApiError && error.status === 404;
  if (missing || (data && data.studio.ownerId !== user?.id)) return <NotYours />;
  if (!data) {
    if (error) return <LoadError error={error} onRetry={() => mutate()} />;
    return <FormSkeleton />;
  }

  const { studio } = data;
  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-wrap items-center gap-4 rounded-md border border-neutral-200 bg-neutral-50 px-5 py-4">
        <ListingStatusBadge status={studio.status} />
        <p className="text-sm text-neutral-700">{LISTING_STATUS_META[studio.status].description}</p>
        <div className="flex flex-wrap gap-2.5 sm:ml-auto">
          {studio.status === "active" ? (
            <Button
              size="sm"
              variant="secondary"
              disabled={busy}
              onClick={() => change(studio, "paused")}
            >
              Pause
            </Button>
          ) : null}
          {studio.status === "paused" || studio.status === "archived" ? (
            <Button
              size="sm"
              variant="secondary"
              disabled={busy}
              onClick={() => change(studio, "active")}
            >
              Reopen
            </Button>
          ) : null}
          <Button asChild size="sm" variant="ghost">
            <Link href={`/studios/${studio.id}`}>View Page</Link>
          </Button>
          <Button asChild size="sm" variant="ghost">
            <Link href={`/my-listings/${studio.id}/bookings`}>Bookings</Link>
          </Button>
        </div>
      </div>

      {/* Keyed by id, so another studio starts with its own values. */}
      <UpdateForm key={studio.id} studio={studio} />
    </div>
  );
}

function UpdateForm({ studio }: { studio: Studio }) {
  const router = useRouter();
  const [form, setForm] = useState(() => formFrom(studio));
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState<ListingStatus | null>(null);

  const patch = (changes: Partial<StudioForm>) => {
    setForm((f) => ({ ...f, ...changes }));
    setFormError("");
    setErrors((e) => {
      const left = { ...e };
      for (const field of Object.keys(changes)) delete left[field as keyof StudioForm];
      return left;
    });
  };

  const save = async (status: ListingStatus) => {
    const found = checkForm(form, status);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setFormError("Some fields need another look. They're marked in red above.");
      return;
    }

    // Send only what changed, so an older tab can't undo newer changes.
    const before: Record<string, unknown> = toRequest(formFrom(studio));
    const changes = Object.entries({ ...toRequest(form), status }).filter(
      ([field, value]) =>
        JSON.stringify(value) !==
        JSON.stringify(field === "status" ? studio.status : before[field]),
    );

    setSaving(status);
    setFormError("");
    try {
      const saved = await api<{ studio: Studio }>(`/studios/${studio.id}`, {
        method: "PATCH",
        body: Object.fromEntries(changes),
      });
      setForm(formFrom(saved.studio));
      refreshStudios();
      toast.success(
        studio.status === "draft" && status === "active" ? "Studio published." : "Studio updated.",
        { description: "Your changes are saved." },
      );
      router.push("/my-listings");
    } catch (error) {
      if (error instanceof ApiError) setErrors(error.fields);
      setFormError(errorMessage(error));
    }
    setSaving(null);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save(studio.status);
      }}
      className="flex max-w-3xl flex-col gap-16"
      noValidate
    >
      {SECTIONS.map(({ title, Fields }) => (
        <section key={title} className="flex flex-col gap-6" aria-label={title}>
          <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-neutral-950">
            {title}
          </h2>
          <Fields form={form} patch={patch} errors={errors} />
        </section>
      ))}

      <div className="flex flex-col gap-4 border-t border-neutral-200 pt-6">
        {formError ? (
          <p className="rounded-sm bg-error-soft px-4 py-3 text-sm text-error" role="alert">
            {formError}
          </p>
        ) : null}
        <div className="flex flex-wrap items-center gap-3">
          {studio.status === "draft" ? (
            <Button type="button" onClick={() => save("active")} disabled={saving !== null}>
              {saving === "active" ? "Publishing..." : "Save and Publish"}
            </Button>
          ) : null}
          <Button
            type="submit"
            variant={studio.status === "draft" ? "secondary" : "primary"}
            disabled={saving !== null}
          >
            {saving === studio.status ? "Saving..." : "Save Changes"}
          </Button>
          <Button asChild variant="ghost">
            <Link href="/my-listings">Back to My Studio Listings</Link>
          </Button>
        </div>
      </div>
    </form>
  );
}

function FormSkeleton() {
  return (
    <div className="flex max-w-3xl flex-col gap-6" aria-busy="true">
      <div className="skeleton h-16 w-full rounded-md" />
      <div className="skeleton mt-6 h-8 w-48" />
      <div className="skeleton h-12 w-full" />
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="skeleton h-12" />
        <div className="skeleton h-12" />
      </div>
      <div className="skeleton h-40 w-full" />
    </div>
  );
}

function NotYours() {
  return (
    <div className="flex flex-col items-start gap-5 rounded-md border border-dashed border-neutral-300 bg-neutral-100/60 px-8 py-14">
      <div>
        <p className="font-display text-2xl font-bold tracking-[-0.03em] text-neutral-950">
          You can&rsquo;t update this studio.
        </p>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-neutral-600">
          It belongs to someone else, or it no longer exists. If it&rsquo;s yours, log in with the
          account that added it.
        </p>
      </div>
      <Button asChild variant="secondary">
        <Link href="/my-listings">Back to My Studio Listings</Link>
      </Button>
    </div>
  );
}
