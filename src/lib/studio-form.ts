import { minutesOf } from "@/lib/format";
import { IMAGE_HOST_HINT, isAllowedImage } from "@/lib/images";
import type {
  CancellationPolicy,
  ListingStatus,
  Studio,
  WeeklyHours,
} from "@/lib/types";

/** What Add Studio and Update Studio fill in. Numbers stay text while typing. */
export interface StudioForm {
  name: string;
  /** The id of a category, or "" until one is chosen. */
  category: string;
  city: string;
  area: string;
  address: string;
  tagline: string;
  description: string;
  capacity: string;
  sizeSqft: string;
  hourlyRate: string;
  securityDeposit: string;
  minHours: string;
  maxHours: string;
  cancellationPolicy: CancellationPolicy;
  images: string[];
  equipment: string[];
  amenities: string[];
  weeklyHours: WeeklyHours;
  unavailableDates: string[];
  advanceWindowDays: string;
}

export type FormErrors = Partial<Record<keyof StudioForm, string>>;

export const MAX_PHOTOS = 10;

/** Empty, apart from booking rules and opening hours to start from. */
export function newStudioForm(): StudioForm {
  const weekday = { open: "10:00", close: "20:00" };
  return {
    name: "",
    category: "",
    city: "",
    area: "",
    address: "",
    tagline: "",
    description: "",
    capacity: "",
    sizeSqft: "",
    hourlyRate: "",
    securityDeposit: "0",
    minHours: "2",
    maxHours: "8",
    cancellationPolicy: "moderate",
    images: [],
    equipment: [],
    amenities: [],
    weeklyHours: {
      0: null,
      1: weekday,
      2: weekday,
      3: weekday,
      4: weekday,
      5: weekday,
      6: { open: "11:00", close: "19:00" },
    },
    unavailableDates: [],
    advanceWindowDays: "60",
  };
}

export function formFrom(studio: Studio): StudioForm {
  return {
    name: studio.name,
    category: studio.category,
    city: studio.city,
    area: studio.area,
    address: studio.address ?? "",
    tagline: studio.tagline,
    description: studio.description,
    capacity: String(studio.capacity),
    sizeSqft: String(studio.sizeSqft),
    hourlyRate: String(studio.hourlyRate),
    securityDeposit: String(studio.securityDeposit),
    minHours: String(studio.minHours),
    maxHours: String(studio.maxHours),
    cancellationPolicy: studio.cancellationPolicy,
    images: studio.images,
    equipment: studio.equipment,
    amenities: studio.amenities,
    weeklyHours: studio.weeklyHours,
    unavailableDates: studio.unavailableDates,
    advanceWindowDays: String(studio.advanceWindowDays),
  };
}

/** The form as the server wants it. */
export function toRequest(form: StudioForm) {
  return {
    ...form,
    name: form.name.trim(),
    city: form.city.trim(),
    area: form.area.trim(),
    address: form.address.trim(),
    tagline: form.tagline.trim(),
    description: form.description.trim(),
    capacity: Number(form.capacity),
    sizeSqft: Number(form.sizeSqft),
    hourlyRate: Number(form.hourlyRate),
    securityDeposit: Number(form.securityDeposit),
    minHours: Number(form.minHours),
    maxHours: Number(form.maxHours),
    advanceWindowDays: Number(form.advanceWindowDays),
  };
}

/** The smallest and largest value of each number, the same as on the server. */
const LIMITS = {
  capacity: { label: "Capacity", min: 1, max: 500 },
  sizeSqft: { label: "Size", min: 50, max: 100_000 },
  hourlyRate: { label: "The hourly rate", min: 1, max: 10_000 },
  securityDeposit: { label: "The security deposit", min: 0, max: 50_000 },
  advanceWindowDays: { label: "The book-ahead window", min: 7, max: 365 },
};

/**
 * Finds mistakes before anything is sent. The server checks everything again.
 * A draft may be unfinished, so it only needs a name, category, city and numbers.
 */
export function checkForm(form: StudioForm, status: ListingStatus): FormErrors {
  const errors: FormErrors = {};

  if (form.name.trim().length < 2) errors.name = "Give your studio a name, at least 2 characters.";
  if (!form.category) errors.category = "Choose a category.";
  if (form.city.trim().length < 2) errors.city = "Add the city.";
  for (const [field, { label, min, max }] of Object.entries(LIMITS)) {
    const text = form[field as keyof typeof LIMITS].trim();
    if (!/^\d+$/.test(text) || Number(text) < min || Number(text) > max) {
      errors[field as keyof typeof LIMITS] =
        `${label} must be a whole number from ${min} to ${max.toLocaleString("en-US")}.`;
    }
  }
  if (Number(form.maxHours) < Number(form.minHours)) {
    errors.maxHours = "The longest booking can't be shorter than the shortest one.";
  }
  if (!form.images.every(isAllowedImage)) errors.images = IMAGE_HOST_HINT;

  const days = Object.values(form.weeklyHours).filter((hours) => hours !== null);
  if (days.some((hours) => hours.close <= hours.open)) {
    errors.weeklyHours = "Opening time must come before closing time on every open day.";
  }
  if (status === "draft") return errors;

  if (!form.area.trim()) errors.area = "Add the area, so people can find you.";
  if (!form.tagline.trim()) errors.tagline = "Add one sentence that sells the space.";
  if (!form.description.trim()) errors.description = "Tell creators what the space is like to work in.";
  if (form.images.length === 0) errors.images = "Add at least one photo.";
  const longest = Math.max(0, ...days.map((h) => minutesOf(h.close) - minutesOf(h.open)));
  if (!errors.weeklyHours && longest < Number(form.minHours) * 60) {
    errors.weeklyHours = "Open at least one day for as long as your shortest booking.";
  }
  return errors;
}
