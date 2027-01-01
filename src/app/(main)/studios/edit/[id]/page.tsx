import { RequireAuth } from "@/components/gates";
import { PageHeader } from "@/components/section";
import { EditStudioContent } from "@/components/host/edit-studio-content";

export const metadata = {
  title: "Update Studio",
  description: "Change your studio's details, prices, photos and opening hours.",
};

export default function EditStudioPage() {
  return (
    <div className="container-page pb-24">
      <PageHeader
        eyebrow="Hosting"
        title="Update studio."
        description="Saved changes show everywhere right away. Bookings you already have keep their price."
      />
      <div className="mt-14">
        <RequireAuth>
          <EditStudioContent />
        </RequireAuth>
      </div>
    </div>
  );
}
