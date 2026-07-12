// app/user/page.tsx

import UserTransaction from "@/components/user/transaction";

import { redirect } from "next/navigation";

export default function UserPage({
  searchParams,
}: {
  searchParams: { tab?: string };
}) {
  // tab이 없을 때만 딱 한 번 redirect
  if (!searchParams.tab) {
    redirect("/user?tab=TRANSACTION");
  }

  return <UserTransaction />;
}
