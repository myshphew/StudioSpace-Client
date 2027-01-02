import {
  CalendarCheck,
  Heart,
  LayoutDashboard,
  ListChecks,
  Plus,
  Store,
  User,
  type LucideIcon,
} from "lucide-react";

export interface AccountLink {
  href: string;
  label: string;
  icon: LucideIcon;
  /** The label in two parts. Where there is little room, only `short` is shown. */
  prefix?: string;
  short?: string;
}

const DASHBOARD: AccountLink = { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard };
const ADD_STUDIO: AccountLink = { href: "/add-studio", label: "Add New Studio", icon: Plus };
const LISTINGS: AccountLink = {
  href: "/my-listings",
  label: "My Studio Listings",
  prefix: "My Studio",
  short: "Listings",
  icon: Store,
};
const BOOKINGS: AccountLink = {
  href: "/my-bookings",
  label: "My Bookings",
  prefix: "My",
  short: "Bookings",
  icon: CalendarCheck,
};
const REQUESTS: AccountLink = {
  href: "/my-listings/requests",
  label: "Booking Requests",
  prefix: "Booking",
  short: "Requests",
  icon: ListChecks,
};
const FAVORITES: AccountLink = { href: "/favorites", label: "Favorites", icon: Heart };
const PROFILE: AccountLink = {
  href: "/profile",
  label: "My Profile",
  prefix: "My",
  short: "Profile",
  icon: User,
};

/** The pages of a signed-in person, used by the avatar menu and the phone menu. */
export const MAIN_LINKS = [DASHBOARD, ADD_STUDIO, LISTINGS, BOOKINGS];
export const MORE_LINKS = [REQUESTS, FAVORITES, PROFILE];

/** The same pages in the menu beside them. */
export const ACCOUNT_LINKS = [DASHBOARD, BOOKINGS, REQUESTS, LISTINGS, FAVORITES, PROFILE];
