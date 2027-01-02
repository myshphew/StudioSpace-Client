import { AccountNav } from "@/components/layout/account-nav";

/** The pages behind the login, with their own menu: beside the page on wide screens, above it on others. */
export default function AccountLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="container-page pb-24 pt-3 xl:grid xl:grid-cols-[224px_minmax(0,1fr)] xl:gap-14 xl:pt-9">
      <AccountNav />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
