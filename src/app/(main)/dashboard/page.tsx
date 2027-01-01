import { RequireAuth } from "@/components/gates";
import { PageHeader } from "@/components/section";
import { DashboardContent } from "@/components/account/dashboard-content";

export const metadata = {
  title: "Dashboard",
  description: "Your studios, booking requests and upcoming bookings at a glance.",
};

export default function DashboardPage() {
  return (
    <div className="container-page pb-24">
      <PageHeader
        eyebrow="Your account"
        title="Dashboard."
        description="What you host, what needs an answer and what's coming up."
      />
      <div className="mt-14">
        <RequireAuth>
          <DashboardContent />
        </RequireAuth>
      </div>
    </div>
  );
}
