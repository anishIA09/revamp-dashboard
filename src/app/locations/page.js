import { PlaceholderPage } from "@/components/placeholder-page";
import { LocationIcon } from "@/components/icons";

export const metadata = { title: "Locations" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Locations"
      description="Keep listings, hours and contact details accurate everywhere."
      Icon={LocationIcon}
    />
  );
}
