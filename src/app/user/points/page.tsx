// app/user/page.tsx
import UserPoints from "@/components/user/points";

import { redirect } from "next/navigation";

export default function UserPage({
  searchParams,
}: {
  searchParams: { tab?: string };
}) {
  // tab이 없을 때만 딱 한 번 redirect
  if (!searchParams.tab) {
    redirect("/user/points?tab=ALL");
  }

  return <UserPoints />;
}
