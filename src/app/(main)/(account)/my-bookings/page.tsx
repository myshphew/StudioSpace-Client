import { RequireAuth } from "@/components/gates";
import { AccountHeader } from "@/components/section";
import { BookingsContent } from "@/components/account/bookings-content";

export const metadata = {
  title: "My Bookings",
  description: "Every booking you've asked for, and where it stands.",
};

export default function MyBookingsPage() {
  return (
    <>
      <AccountHeader
        title="My Bookings."
        description="A request stays pending until the host confirms it. Only confirmed bookings hold your time."
      />
      <div className="mt-8">
        <RequireAuth>
          <BookingsContent />
        </RequireAuth>
      </div>
    </>
  );
}
