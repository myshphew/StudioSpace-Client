"use client";

import { useState } from "react";
import { ImageIcon, X } from "lucide-react";
import { PhotoUpload } from "@/components/photo-upload";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { IMAGE_HOST_HINT, isAllowedImage, smallPhoto } from "@/lib/images";
import { IMG } from "@/lib/photos";
import { MAX_PHOTOS } from "@/lib/studio-form";

const SAMPLES = [
  IMG.photoStudioCyc,
  IMG.whiteDaylight,
  IMG.cameraFlatlay,
  IMG.loungeSofa,
  IMG.glassCorridor,
  IMG.filmCamera,
  IMG.clapperboard,
  IMG.neonCorridor,
  IMG.sm7bDark,
  IMG.condenserMic,
  IMG.musicRoomGuitars,
  IMG.rehearsalRoom,
  IMG.painterDesk,
  IMG.galleryWall,
  IMG.moroccanInterior,
];

/** The studio's photos in order. The first one is the cover. */
export function PhotoPicker({
  value,
  onChange,
  error,
}: {
  value: string[];
  onChange: (next: string[]) => void;
  error?: string;
}) {
  const [link, setLink] = useState("");
  const [linkError, setLinkError] = useState("");
  const isFull = value.length >= MAX_PHOTOS;

  const add = (url: string) => {
    if (!value.includes(url)) onChange([...value, url]);
  };

  const addLink = () => {
    const url = link.trim();
    if (!isAllowedImage(url)) {
      setLinkError(IMAGE_HOST_HINT);
      return;
    }
    add(url);
    setLink("");
    setLinkError("");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <p className="text-[13px] font-medium text-neutral-800">
          Photos <span className="text-neutral-600">({value.length} of {MAX_PHOTOS})</span>
        </p>
        <p className="text-[13px] leading-relaxed text-neutral-600">
          Show the room first, then the details. The first photo is the cover.
        </p>
        {error ? (
          <p className="text-[13px] text-error" role="alert">
            {error}
          </p>
        ) : null}
      </div>

      {value.length > 0 ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5" aria-label="Chosen photos">
          {value.map((url, i) => (
            <li key={url} className="flex flex-col gap-1.5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-neutral-200 bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={smallPhoto(url)}
                  alt={`Photo ${i + 1}`}
                  className="absolute inset-0 size-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => onChange(value.filter((v) => v !== url))}
                  aria-label={`Remove photo ${i + 1}`}
                  className="absolute right-1.5 top-1.5 flex size-8 items-center justify-center rounded-full bg-neutral-50/90 text-neutral-900 transition-colors hover:bg-error hover:text-brand-canvas"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>
              {i === 0 ? (
                <p className="py-1 text-[13px] font-semibold text-neutral-950">Cover</p>
              ) : (
                <button
                  type="button"
                  onClick={() => onChange([url, ...value.filter((v) => v !== url)])}
                  className="self-start py-1 text-[13px] text-neutral-700 underline underline-offset-4 hover:text-neutral-950"
                >
                  Make cover
                </button>
              )}
            </li>
          ))}
        </ul>
      ) : null}

      <PhotoUpload id="photo-upload" room={MAX_PHOTOS - value.length} onUploaded={add} />

      <Field
        label="Or add a photo by link"
        htmlFor="photo-link"
        error={linkError}
        hint={IMAGE_HOST_HINT}
        className="max-w-xl"
      >
        <div className="flex gap-2">
          <Input
            id="photo-link"
            type="url"
            inputMode="url"
            value={link}
            disabled={isFull}
            onChange={(e) => {
              setLink(e.target.value);
              setLinkError("");
            }}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              e.preventDefault();
              if (link.trim()) addLink();
            }}
            placeholder="https://i.ibb.co/..."
            aria-invalid={Boolean(linkError)}
          />
          <Button
            type="button"
            variant="secondary"
            onClick={addLink}
            disabled={isFull || !link.trim()}
          >
            <ImageIcon className="size-4" aria-hidden />
            Add
          </Button>
        </div>
      </Field>

      <details className="group rounded-md border border-neutral-200 bg-neutral-50 p-4">
        <summary className="cursor-pointer text-[13px] font-medium text-neutral-800">
          Or use a sample photo
        </summary>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-8">
          {SAMPLES.filter((url) => !value.includes(url)).map((url) => (
            <button
              key={url}
              type="button"
              onClick={() => add(url)}
              disabled={isFull}
              aria-label={`Add sample photo ${SAMPLES.indexOf(url) + 1}`}
              className="relative aspect-[4/3] overflow-hidden rounded-sm border border-neutral-200 bg-neutral-100 transition-opacity hover:opacity-80 disabled:opacity-40"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={smallPhoto(url)}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover"
              />
            </button>
          ))}
        </div>
      </details>
    </div>
  );
}
