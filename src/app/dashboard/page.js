import { PlaceholderPage } from "@/components/placeholder-page";
import { HomeIcon } from "@/components/icons";

export const metadata = { title: "Dashboard" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Dashboard"
      description="Performance across every channel and location at a glance."
      Icon={HomeIcon}
    />
  );
}
