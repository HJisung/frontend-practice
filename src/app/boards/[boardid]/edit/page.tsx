"use client";

import { FetchBoardDocument } from "@/commons/graphql/graphql";
import UpdateBoardForm from "@/components/board-write/form/UpdateBoardForm";
import { useQuery } from "@apollo/client";
import { useParams } from "next/navigation";
import { useMemo } from "react";

export default function BoardEditPage() {
  const params = useParams();

  const boardId = useMemo(() => {
    const v = params.boardid;
    return Array.isArray(v) ? v[0] : v;
  }, [params]);

  const { data } = useQuery(FetchBoardDocument, {
    variables: {
      boardId,
    },
  });
  return <UpdateBoardForm data={data} boardId={boardId} />;
}
