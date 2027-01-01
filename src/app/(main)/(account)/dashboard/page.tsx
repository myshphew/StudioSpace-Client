import { RequireAuth } from "@/components/gates";
import { AccountHeader } from "@/components/section";
import { DashboardContent } from "@/components/account/dashboard-content";

export const metadata = {
  title: "Dashboard",
  description: "Your studios, booking requests and upcoming bookings at a glance.",
};

export default function DashboardPage() {
  return (
    <>
      <AccountHeader
        title="Dashboard."
        description="What you host, what needs an answer and what's coming up."
      />
      <div className="mt-8">
        <RequireAuth>
          <DashboardContent />
        </RequireAuth>
      </div>
    </>
  );
}
