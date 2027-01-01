import { RequireAuth } from "@/components/gates";
import { AccountHeader } from "@/components/section";
import { FavoritesGrid } from "@/components/account/favorites-grid";

export const metadata = {
  title: "Favorites",
  description: "The studios you've saved for later.",
};

export default function FavoritesPage() {
  return (
    <>
      <AccountHeader
        title="Favorites."
        description="Keep the spaces you like in one place, on every device, and compare them before you book."
      />
      <div className="mt-8">
        <RequireAuth>
          <FavoritesGrid />
        </RequireAuth>
      </div>
    </>
  );
}
