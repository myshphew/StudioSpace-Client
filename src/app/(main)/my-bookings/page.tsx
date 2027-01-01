import { RequireAuth } from "@/components/gates";
import { PageHeader } from "@/components/section";
import { BookingsContent } from "@/components/account/bookings-content";

export const metadata = {
  title: "My Bookings — StudioSpace",
  description: "Every booking you've asked for, and where it stands.",
};

export default function MyBookingsPage() {
  return (
    <div className="container-page pb-24">
      <PageHeader
        eyebrow="Your sessions"
        title="My Bookings."
        description="A request stays pending until the host confirms it. Only confirmed bookings hold your time."
      />
      <div className="mt-14">
        <RequireAuth>
          <BookingsContent />
        </RequireAuth>
      </div>
    </div>
  );
}
