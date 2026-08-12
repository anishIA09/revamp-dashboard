import { PlaceholderPage } from "@/components/placeholder-page";
import { UsersIcon } from "@/components/icons";

export const metadata = { title: "Users" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Users"
      description="Invite teammates and manage what each role can access."
      Icon={UsersIcon}
    />
  );
}
