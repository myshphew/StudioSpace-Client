import { RequireAuth } from "@/components/gates";
import { PageHeader } from "@/components/section";
import { StudioBookingsContent } from "@/components/host/studio-bookings-content";

export const metadata = {
  title: "Studio Bookings — StudioSpace",
  description: "Booking requests and bookings for this studio.",
};

export default function ListingBookingsPage() {
  return (
    <div className="container-page pb-24">
      <PageHeader
        eyebrow="Hosting"
        title="Studio bookings."
        description="Requests and bookings for this space. You confirm or decline each one."
      />
      <div className="mt-14">
        <RequireAuth>
          <StudioBookingsContent />
        </RequireAuth>
      </div>
    </div>
  );
}
