import { RequireAuth } from "@/components/gates";
import { AccountHeader } from "@/components/section";
import { RequestsQueueContent } from "@/components/host/requests-queue-content";

export const metadata = {
  title: "Booking Requests",
  description: "Booking requests for all your studios in one place.",
};

export default function BookingRequestsPage() {
  return (
    <>
      <AccountHeader
        title="Booking Requests."
        description="Confirm what fits and decline what doesn't. A request only becomes a booking once you confirm it."
      />
      <div className="mt-8">
        <RequireAuth>
          <RequestsQueueContent />
        </RequireAuth>
      </div>
    </>
  );
}
