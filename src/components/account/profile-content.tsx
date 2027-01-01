"use client";

import { useState } from "react";
import { toast } from "sonner";
import useSWR from "swr";
import { api, errorMessage } from "@/lib/api";
import type { StudioSummary, User } from "@/lib/types";
import { useSession } from "@/lib/auth/session";
import { useMyBookings } from "@/lib/bookings";
import { useDemoData } from "@/lib/hooks";
import { IMAGE_HOST_HINT, isAllowedImage } from "@/lib/images";
import { Avatar } from "@/components/avatar";
import { PhotoUpload } from "@/components/photo-upload";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/input";

export function ProfileContent() {
  const { user } = useSession();
  const data = useDemoData();
  const mine = useSWR<{ studios: StudioSummary[] }>("/studios/mine");
  const bookings = useMyBookings().data?.bookings;

  if (!user) return null;

  const favoritesCount = (data.favorites[user.id] ?? []).length;

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
      {/* Keyed by user id, so another account starts with its own details. */}
      <ProfileForm key={user.id} user={user} />

      <aside className="flex h-fit flex-col gap-6 rounded-lg border border-neutral-200 bg-neutral-50 p-6">
        <p className="eyebrow">At a glance</p>
        <dl className="flex flex-col gap-4 text-sm">
          <Stat label="Studios" value={mine.data ? String(mine.data.studios.length) : "–"} />
          <Stat label="Bookings" value={bookings ? String(bookings.length) : "–"} />
          <Stat label="Favorites" value={String(favoritesCount)} />
        </dl>
      </aside>
    </div>
  );
}

const fromUser = (user: User) => ({
  name: user.name,
  image: user.image ?? "",
  location: user.location ?? "",
  bio: user.bio ?? "",
});

function ProfileForm({ user }: { user: User }) {
  const { refresh } = useSession();
  const [form, setForm] = useState(() => fromUser(user));
  const [errors, setErrors] = useState<{ name?: string; image?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);

  const memberSince = new Date(user.createdAt).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const patch = (p: Partial<typeof form>) => {
    setForm((f) => ({ ...f, ...p }));
    setErrors({});
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = {
      name: form.name.trim(),
      image: form.image.trim(),
      location: form.location.trim(),
      bio: form.bio.trim(),
    };
    const problems: typeof errors = {};
    if (body.name.length < 2) problems.name = "Enter your name, at least 2 characters.";
    // A photo that came with the account (such as Google's) may stay as it is.
    if (body.image && body.image !== user.image && !isAllowedImage(body.image))
      problems.image = IMAGE_HOST_HINT;
    setErrors(problems);
    if (Object.keys(problems).length > 0) return;

    setBusy(true);
    try {
      await api("/auth/update-user", { method: "POST", body });
      await refresh();
      setForm(body);
      toast.success("Profile updated.");
    } catch (error) {
      setErrors({ form: errorMessage(error) });
    }
    setBusy(false);
  };

  return (
    <form onSubmit={save} className="flex max-w-2xl flex-col gap-6" noValidate>
      {errors.form ? (
        <p className="rounded-sm bg-error-soft px-4 py-3 text-sm text-error" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className="flex items-center gap-5">
        <Avatar
          name={user.name}
          image={isAllowedImage(form.image) || form.image === user.image ? form.image : null}
          className="size-16 text-xl"
        />
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="break-words font-display text-lg font-bold tracking-[-0.02em] text-neutral-950">
            {user.name}
          </p>
          <p className="text-sm text-neutral-600">Member since {memberSince}</p>
        </div>
      </div>

      <Field label="Full name" htmlFor="profile-name" required error={errors.name}>
        <Input
          id="profile-name"
          autoComplete="name"
          maxLength={100}
          value={form.name}
          onChange={(e) => patch({ name: e.target.value })}
          aria-invalid={Boolean(errors.name)}
        />
      </Field>

      <Field label="Email address" htmlFor="profile-email" hint="You log in with this email. It can't be changed yet.">
        <Input id="profile-email" value={user.email} disabled readOnly />
      </Field>

      <div className="flex flex-col gap-2">
        <p className="text-[13px] font-medium text-neutral-800">Profile photo</p>
        <PhotoUpload
          id="profile-upload"
          onUploaded={(image) => {
            patch({ image });
            toast.success("Photo uploaded.", { description: "Save your profile to use it." });
          }}
        />
      </div>

      <Field label="Photo URL" htmlFor="profile-image" error={errors.image} hint={IMAGE_HOST_HINT}>
        <Input
          id="profile-image"
          type="url"
          inputMode="url"
          value={form.image}
          onChange={(e) => patch({ image: e.target.value })}
          placeholder="https://i.ibb.co/..."
          aria-invalid={Boolean(errors.image)}
        />
      </Field>

      <Field label="Location" htmlFor="profile-location" hint="Your neighbourhood or city.">
        <Input
          id="profile-location"
          maxLength={100}
          value={form.location}
          onChange={(e) => patch({ location: e.target.value })}
          placeholder="Dhanmondi, Dhaka"
        />
      </Field>

      <Field label="Short bio" htmlFor="profile-bio" hint="A couple of lines about what you make.">
        <Textarea
          id="profile-bio"
          maxLength={500}
          value={form.bio}
          onChange={(e) => patch({ bio: e.target.value })}
          placeholder="Photographer, filmmaker or the one with the podcast..."
          className="min-h-32"
        />
      </Field>

      <div className="flex items-center justify-start gap-4">
        <Button type="submit" disabled={busy}>
          {busy ? "Saving..." : "Save Profile"}
        </Button>
        <button
          type="button"
          onClick={() => {
            setForm(fromUser(user));
            setErrors({});
          }}
          className="py-2 text-sm text-neutral-600 underline-offset-4 hover:text-neutral-950 hover:underline"
        >
          Reset
        </button>
      </div>
    </form>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-neutral-600">{label}</dt>
      <dd className="font-display text-lg font-bold text-neutral-950">{value}</dd>
    </div>
  );
}
