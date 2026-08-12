import { PlaceholderPage } from "@/components/placeholder-page";
import { PostIcon } from "@/components/icons";

export const metadata = { title: "Posts" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Posts"
      description="Schedule and publish posts to your connected business profiles."
      Icon={PostIcon}
    />
  );
}
