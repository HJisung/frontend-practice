"use client";
import { FetchBoardDocument } from "@/commons/graphql/graphql";
import CommentsList from "@/components/boards-detail/comment-list";
import CommentWrite from "@/components/boards-detail/comment-write";
import BoardDetail from "@/components/boards-detail/detail";
import { useQuery } from "@apollo/client";
import { useParams } from "next/navigation";
import { useMemo } from "react";

export default function BoardDetailPage() {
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
  return (
    <div 
    style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        
        paddingTop:"40px"
      }}>
      <BoardDetail boardId={boardId} data={data} />
      <CommentWrite isEdit={false} boardId={boardId} />
      <CommentsList boardId={boardId} />
    </div>
  );
}
