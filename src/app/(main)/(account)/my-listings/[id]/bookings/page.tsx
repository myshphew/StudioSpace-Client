import { RequireAuth } from "@/components/gates";
import { AccountHeader } from "@/components/section";
import { StudioBookingsContent } from "@/components/host/studio-bookings-content";

export const metadata = {
  title: "Studio Bookings",
  description: "Booking requests and bookings for this studio.",
};

export default function ListingBookingsPage() {
  return (
    <>
      <AccountHeader
        title="Studio bookings."
        description="Requests and bookings for this space. You confirm or decline each one."
      />
      <div className="mt-8">
        <RequireAuth>
          <StudioBookingsContent />
        </RequireAuth>
      </div>
    </>
  );
}
