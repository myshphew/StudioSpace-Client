"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronsUpDown, LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/avatar";
import { Logo } from "@/components/logo";
import { MAIN_LINKS, MORE_LINKS } from "@/lib/account-links";
import { useSession } from "@/lib/auth/session";
import { cn } from "@/lib/utils";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeButton } from "@/components/theme-button";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/studios", label: "Explore Studios" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const { user, ready, error } = useSession();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 bg-page/95 backdrop-blur transition-[box-shadow] duration-200",
        scrolled ? "shadow-[0_1px_0_0_var(--color-line)]" : "shadow-[0_1px_0_0_transparent]",
      )}
    >
      <div className="container-page relative flex h-[68px] items-center justify-between gap-6 lg:h-20">
        <Link
          href="/"
          aria-label="StudioSpace — home"
          className="rounded-xs outline-offset-4 focus-visible:outline-2"
        >
          <Logo />
        </Link>

        <nav
          aria-label="Main"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            // Updating your own studio isn't exploring.
            const active =
              (pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`))) &&
              !pathname.startsWith("/studios/edit/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative inline-flex h-11 items-center whitespace-nowrap text-[15px] text-body transition-colors hover:text-ink",
                  active && "glow-mark font-semibold text-ink",
                )}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <Button asChild variant="ghost" size="sm" className="hidden text-[15px] min-[1360px]:inline-flex">
            <Link href="/add-studio">List your space</Link>
          </Button>
          <ThemeButton className="hidden lg:flex" />
          {user ? (
            <ProfileMenu />
          ) : !ready && !error ? (
            // Nobody knows yet who is signed in, so don't offer to log in.
            <span className="skeleton size-9 rounded-full" aria-hidden />
          ) : (
            <>
              <Button asChild variant="ghost" size="sm" className="hidden text-[15px] lg:inline-flex">
                <Link href="/login">Log in</Link>
              </Button>
              <Button asChild variant="dark" size="sm" className="hidden px-5 text-[15px] lg:inline-flex">
                <Link href="/register">Register</Link>
              </Button>
            </>
          )}
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

function ProfileMenu() {
  const { user, logOut } = useSession();

  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="flex min-h-11 items-center gap-2.5 rounded-full outline-offset-2 outline-ink transition-opacity hover:opacity-80 focus-visible:outline-2"
          aria-label="Open account menu"
        >
          <Avatar name={user.name} image={user.image} />
          <span className="hidden max-w-28 truncate text-sm font-medium 2xl:block">{user.name}</span>
          <ChevronsUpDown className="size-3.5 text-muted" aria-hidden />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 max-w-[calc(100vw-2rem)]">
        <div className="flex items-center gap-3 px-3 py-2.5">
          <Avatar name={user.name} image={user.image} className="size-11 text-base" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
            <p className="truncate text-sm text-muted">{user.email}</p>
          </div>
        </div>
        {[MAIN_LINKS, MORE_LINKS].map((links) => (
          <DropdownMenuGroup key={links[0].href}>
            <DropdownMenuSeparator />
            {links.map(({ href, label, icon: Icon }) => (
              <DropdownMenuItem key={href} asChild>
                <Link href={href}>
                  <Icon className="size-4 text-muted" aria-hidden />
                  {label}
                </Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={logOut} className="data-[highlighted]:text-error">
          <LogOut className="size-4 text-muted" aria-hidden />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
