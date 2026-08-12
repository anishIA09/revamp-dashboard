import { PlaceholderPage } from "@/components/placeholder-page";
import { CampaignIcon } from "@/components/icons";

export const metadata = { title: "Campaigns" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Campaigns"
      description="Plan, launch and measure local campaigns per location."
      Icon={CampaignIcon}
    />
  );
}
