import { RequireAuth } from "@/components/gates";
import { PageHeader } from "@/components/section";
import { RequestsQueueContent } from "@/components/host/requests-queue-content";

export const metadata = {
  title: "Booking Requests — StudioSpace",
  description: "Booking requests for all your studios in one place.",
};

export default function BookingRequestsPage() {
  return (
    <div className="container-page pb-24">
      <PageHeader
        eyebrow="Hosting"
        title="Booking Requests."
        description="Confirm what fits and decline what doesn't. A request only becomes a booking once you confirm it."
      />
      <div className="mt-14">
        <RequireAuth>
          <RequestsQueueContent />
        </RequireAuth>
      </div>
    </div>
  );
}
