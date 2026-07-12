"use client";

import HotBoard from "@/components/boards-list/hot";
import BoardsList from "@/components/boards-list/list";

export default function BoardsPage() {
  return (
    <div className="flex flex-col gap-10 pt-10">
      <HotBoard />
      <BoardsList/>
    </div>
  );
}
