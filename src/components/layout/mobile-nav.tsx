"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LogOut, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/avatar";
import { Logo } from "@/components/logo";
import { MAIN_LINKS, MORE_LINKS } from "@/lib/account-links";
import { useSession } from "@/lib/auth/session";
import { ThemeButton } from "@/components/theme-button";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/studios", label: "Explore Studios" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { user, logOut } = useSession();

  const logout = () => {
    setOpen(false);
    void logOut();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          className="-mr-2 flex size-11 items-center justify-center rounded-xs text-ink lg:hidden"
          aria-label="Open navigation"
        >
          <span className="flex flex-col gap-1.5" aria-hidden>
            <span className="h-0.5 w-5 bg-current" />
            <span className="h-0.5 w-5 bg-current" />
          </span>
        </button>
      </DialogTrigger>
      <DialogContent
        showClose={false}
        className="data-[state=open]:anim-sheet right-0 left-auto top-0 h-dvh max-h-dvh max-w-sm translate-x-0 translate-y-0 rounded-none border-l border-line p-0 sm:max-w-sm"
      >
        <DialogTitle className="sr-only">Navigation</DialogTitle>
        <div className="flex min-h-full flex-col">
          <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-line px-5">
            <DialogClose asChild>
              <Link href="/" aria-label="StudioSpace — home">
                <Logo />
              </Link>
            </DialogClose>
            <div className="flex items-center gap-1">
              <ThemeButton />
              <DialogClose asChild>
                <button
                  className="-mr-2 flex size-11 items-center justify-center rounded-xs text-body hover:bg-quiet"
                  aria-label="Close navigation"
                >
                  <X className="size-5" />
                </button>
              </DialogClose>
            </div>
          </div>

          <div className="flex flex-1 flex-col px-5 py-6">
            <nav className="flex flex-col" aria-label="Mobile">
              {LINKS.map((link) => (
                <DialogClose asChild key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className="border-b border-line py-3.5 font-display text-xl font-bold tracking-[-0.03em] text-ink"
                  >
                    <span
                      className={cn(
                        pathname === link.href && "underline decoration-2 underline-offset-8",
                      )}
                    >
                      {link.label}
                    </span>
                  </Link>
                </DialogClose>
              ))}
            </nav>

            {user ? (
              <>
                <div className="mt-8 flex items-center gap-3">
                  <Avatar name={user.name} image={user.image} className="size-11 text-base" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
                    <p className="truncate text-sm text-muted">{user.email}</p>
                  </div>
                </div>
                <nav className="mt-3 flex flex-col" aria-label="Account">
                  {[...MAIN_LINKS, ...MORE_LINKS].map(({ href, label, icon: Icon }) => (
                    <DialogClose asChild key={href}>
                      <Link
                        href={href}
                        className="flex items-center gap-3 border-b border-line py-3 text-[15px] font-medium text-ink"
                      >
                        <Icon className="size-4 text-muted" aria-hidden />
                        {label}
                      </Link>
                    </DialogClose>
                  ))}
                </nav>
              </>
            ) : null}
          </div>

          <div className="border-t border-line p-5">
            {user ? (
              <div className="flex flex-col gap-2.5">
                <DialogClose asChild>
                  <Button asChild className="w-full">
                    <Link href="/add-studio">
                      <Plus className="size-4" aria-hidden />
                      List Your Space
                    </Link>
                  </Button>
                </DialogClose>
                <Button variant="secondary" className="w-full" onClick={logout}>
                  <LogOut className="size-4" aria-hidden />
                  Log out
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                <DialogClose asChild>
                  <Button asChild className="w-full">
                    <Link href="/add-studio">List Your Space</Link>
                  </Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button asChild variant="secondary" className="w-full">
                    <Link href="/login">Log in</Link>
                  </Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button asChild variant="dark" className="w-full">
                    <Link href="/register">Register</Link>
                  </Button>
                </DialogClose>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
