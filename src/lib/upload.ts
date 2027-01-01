import { api, ApiError } from "@/lib/api";

export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const PHOTO_RULE = "JPG, PNG or WebP, up to 20 MB each.";
const MAX_BYTES = 20 * 1024 * 1024;
/** Sharp enough for a full-width photo. The server accepts up to 4 MB. */
const MAX_SIDE = 2000;

/** What's wrong with a file, or nothing. */
export function photoProblem(file: File) {
  if (!PHOTO_TYPES.includes(file.type)) return `${file.name} isn't a JPG, PNG or WebP photo.`;
  if (file.size > MAX_BYTES) return `${file.name} is larger than 20 MB.`;
}

/**
 * Saves the photo again at a sensible size. Uploading gets faster, and the
 * place where it was taken, which phones hide in photos, is left out.
 */
async function prepare(file: File): Promise<Blob> {
  const photo = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, MAX_SIDE / Math.max(photo.width, photo.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(photo.width * scale);
  canvas.height = Math.round(photo.height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("No canvas");
  // JPG has no see-through parts, so they become white.
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(photo, 0, 0, canvas.width, canvas.height);
  photo.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("No photo"))),
      "image/jpeg",
      0.85,
    ),
  );
}

/** Uploads one photo and returns its web address. */
export async function uploadPhoto(file: File) {
  const photo = await prepare(file).catch(() => {
    throw new ApiError(400, `${file.name} couldn't be opened. Is it a photo?`);
  });
  const { url } = await api<{ url: string }>("/uploads", { method: "POST", body: photo });
  return url;
}
