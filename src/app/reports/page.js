import { PlaceholderPage } from "@/components/placeholder-page";
import { ReportIcon } from "@/components/icons";

export const metadata = { title: "Reports" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Reports"
      description="Build and share recurring reports for stakeholders."
      Icon={ReportIcon}
    />
  );
}
