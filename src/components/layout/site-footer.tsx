import Link from "next/link";
import { Logo } from "@/components/logo";
import { BrandIcon } from "@/components/brand-icons";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { FooterYear } from "@/components/layout/footer-year";
import { CATEGORY_META, CATEGORY_ORDER } from "@/lib/constants";

const COLUMNS = [
  {
    heading: "Explore",
    links: [
      { href: "/studios", label: "Explore Studios" },
      { href: "/how-it-works", label: "How It Works" },
      { href: "/about", label: "About Us" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    heading: "Popular categories",
    links: CATEGORY_ORDER.map((category) => ({
      href: `/studios?category=${category}`,
      label: CATEGORY_META[category].label,
    })),
  },
  {
    heading: "Hosting",
    links: [
      { href: "/add-studio", label: "List Your Space" },
      { href: "/my-listings", label: "My Studio Listings" },
      { href: "/my-listings/requests", label: "Booking Requests" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/terms", label: "Terms & Conditions" },
      { href: "/privacy", label: "Privacy Policy" },
    ],
  },
];

/** Put StudioSpace's own pages here once they exist. */
const SOCIAL = [
  { icon: "x", label: "X", href: "https://x.com" },
  { icon: "facebook", label: "Facebook", href: "https://www.facebook.com" },
  { icon: "instagram", label: "Instagram", href: "https://www.instagram.com" },
] as const;

export function SiteFooter() {
  return (
    <footer className="dark-section mt-24 bg-neutral-950 text-brand-canvas">
      <div className="container-page pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-8">
            <Logo dark />
            <p className="max-w-sm font-display text-2xl font-bold leading-[1.15] tracking-[-0.03em] text-brand-canvas sm:text-3xl">
              Spaces for ideas.
              <br />
              <span className="text-brand-orange">Built by creators.</span>
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-neutral-400">
              A peer-to-peer creative workspace marketplace connecting creators with inspiring,
              bookable production spaces.
            </p>
            <NewsletterForm />
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:gap-x-6">
            {COLUMNS.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
                  {col.heading}
                </p>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={`${col.heading}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-sm text-neutral-300 underline-offset-4 transition-colors hover:text-brand-canvas hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-neutral-800 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <FooterYear /> StudioSpace. Dhaka, Bangladesh.
          </p>
          <ul className="-mx-2.5 flex items-center gap-1">
            {SOCIAL.map((site) => (
              <li key={site.label}>
                <a
                  href={site.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.label} (opens in a new tab)`}
                  className="flex size-10 items-center justify-center rounded-full text-neutral-300 transition-colors hover:bg-neutral-800 hover:text-brand-canvas"
                >
                  <BrandIcon name={site.icon} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
