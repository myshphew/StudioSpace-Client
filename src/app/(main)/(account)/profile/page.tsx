import { RequireAuth } from "@/components/gates";
import { AccountHeader } from "@/components/section";
import { ProfileContent } from "@/components/account/profile-content";

export const metadata = {
  title: "My Profile",
  description: "Your name, location and bio as they appear across StudioSpace.",
};

export default function ProfilePage() {
  return (
    <>
      <AccountHeader
        title="My Profile."
        description="How creators and hosts see you — keep it human, keep it current."
      />
      <div className="mt-8">
        <RequireAuth>
          <ProfileContent />
        </RequireAuth>
      </div>
    </>
  );
}
