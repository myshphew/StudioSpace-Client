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

interface AccountLink {
  href: string;
  label: string;
  icon: LucideIcon;
}

/** The pages of a signed-in person, used by the avatar menu and the phone menu. */
export const MAIN_LINKS: AccountLink[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/add-studio", label: "Add New Studio", icon: Plus },
  { href: "/my-listings", label: "My Studio Listings", icon: Store },
  { href: "/my-bookings", label: "My Bookings", icon: CalendarCheck },
];

export const MORE_LINKS: AccountLink[] = [
  { href: "/my-listings/requests", label: "Booking Requests", icon: ListChecks },
  { href: "/favorites", label: "Favorites", icon: Heart },
  { href: "/profile", label: "My Profile", icon: User },
];
