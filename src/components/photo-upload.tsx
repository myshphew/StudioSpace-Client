"use client";

import { useEffect, useRef, useState } from "react";
import { ImageUp } from "lucide-react";
import { errorMessage } from "@/lib/api";
import { useSettings } from "@/lib/hooks";
import { PHOTO_RULE, PHOTO_TYPES, photoProblem, uploadPhoto } from "@/lib/upload";
import { cn } from "@/lib/utils";

/**
 * A dashed box for choosing or dropping photos. Each one is uploaded right
 * away, and `onUploaded` gets its web address.
 */
export function PhotoUpload({
  id,
  onUploaded,
  room = 1,
  error,
}: {
  id: string;
  onUploaded: (url: string) => void;
  /** How many more photos fit. */
  room?: number;
  error?: string;
}) {
  const settings = useSettings();
  const [isOver, setIsOver] = useState(false);
  const [work, setWork] = useState<{ preview: string; text: string } | null>(null);
  const [problems, setProblems] = useState<string[]>([]);

  // Photos are added to the newest form, even if it changed while uploading.
  const latest = useRef(onUploaded);
  useEffect(() => {
    latest.current = onUploaded;
  });

  const isOff = settings?.photoUpload === false;
  const isFull = room < 1;
  const disabled = !settings?.photoUpload || isFull || work !== null;

  const upload = async (files: File[]) => {
    if (disabled || files.length === 0) return;
    const found: string[] = [];
    const good = files.filter((file) => {
      const problem = photoProblem(file);
      if (problem) found.push(problem);
      return !problem;
    });
    const chosen = good.slice(0, room);
    if (good.length > room) {
      found.push(room === 1 ? "Only one more photo fits." : `Only ${room} more photos fit.`);
    }
    for (const [i, file] of chosen.entries()) {
      const preview = URL.createObjectURL(file);
      setWork({
        preview,
        text: chosen.length > 1 ? `Uploading ${i + 1} of ${chosen.length}...` : "Uploading...",
      });
      try {
        latest.current(await uploadPhoto(file));
      } catch (e) {
        found.push(errorMessage(e));
      }
      URL.revokeObjectURL(preview);
    }
    setWork(null);
    setProblems(found);
  };

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        onDragOver={(e) => {
          e.preventDefault();
          setIsOver(true);
        }}
        onDragLeave={() => setIsOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsOver(false);
          void upload([...e.dataTransfer.files]);
        }}
        className={cn(
          "flex min-h-32 flex-col items-center justify-center gap-2 rounded-md border border-dashed px-5 py-6 text-center transition-colors",
          "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-neutral-950",
          isOver && !disabled ? "border-neutral-950 bg-neutral-100" : "border-neutral-400 bg-neutral-50",
          disabled ? "cursor-not-allowed" : "cursor-pointer hover:border-neutral-950",
        )}
      >
        <input
          id={id}
          type="file"
          accept={PHOTO_TYPES.join(",")}
          multiple={room > 1}
          disabled={disabled}
          className="sr-only"
          aria-describedby={`${id}-help`}
          onChange={(e) => {
            void upload([...(e.target.files ?? [])]);
            // So that the same file can be chosen again.
            e.target.value = "";
          }}
        />
        {work ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={work.preview} alt="" className="size-16 rounded-sm object-cover opacity-70" />
        ) : (
          <ImageUp className="size-5 text-neutral-600" aria-hidden />
        )}
        <span className="text-sm font-medium text-neutral-950" role="status">
          {work
            ? work.text
            : isOff
              ? "Photo upload isn\u2019t switched on yet"
              : isFull
                ? "No room for more photos"
                : room > 1
                  ? "Choose photos, or drop them here"
                  : "Choose a photo, or drop it here"}
        </span>
        <span id={`${id}-help`} className="text-[13px] text-neutral-600">
          {isOff ? "Add a photo by link instead." : PHOTO_RULE}
        </span>
      </label>
      {(problems.length > 0 ? problems : error ? [error] : []).map((problem) => (
        <p key={problem} className="break-words text-[13px] text-error" role="alert">
          {problem}
        </p>
      ))}
    </div>
  );
}
