/**
 * The only websites photos may come from. next.config.ts reads this list, and
 * the server has the same one in src/images.ts. Change both together.
 */
export const IMAGE_HOSTS = [
  "i.ibb.co", // imgbb, used by photo upload
  "i.postimg.cc",
  "images.unsplash.com",
  "images.pexels.com",
  "res.cloudinary.com",
  "lh3.googleusercontent.com", // Google profile photos
  "avatars.githubusercontent.com",
];

export const IMAGE_HOST_HINT =
  "Use a direct photo link from imgbb, postimage, Unsplash, Pexels or Cloudinary.";

export function isAllowedImage(value: string) {
  if (value.length > 500 || !URL.canParse(value)) return false;
  const url = new URL(value);
  return url.protocol === "https:" && !url.port && IMAGE_HOSTS.includes(url.hostname);
}

/** A smaller copy where the website can make one, for previews. */
export function smallPhoto(link: string, width = 480) {
  if (!URL.canParse(link)) return link;
  const url = new URL(link);
  if (url.hostname !== "images.unsplash.com") return link;
  url.searchParams.set("w", String(width));
  return url.href;
}
