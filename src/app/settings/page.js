import { PlaceholderPage } from "@/components/placeholder-page";
import { SettingsIcon } from "@/components/icons";

export const metadata = { title: "Settings" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Settings"
      description="Workspace, billing and connected platform settings."
      Icon={SettingsIcon}
    />
  );
}
