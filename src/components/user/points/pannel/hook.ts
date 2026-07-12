import {
  DeleteBoardDocument,
  FetchBoardsDocument,
} from "@/commons/graphql/graphql";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";
import { MouseEvent } from "react";

export const useBoardsList = () => {
  const router = useRouter();
  const [deleteBoard] = useMutation(DeleteBoardDocument, {
    refetchQueries: [
      {
        query: FetchBoardsDocument,
      },
    ],
  });
  const onClickBoards = (event: MouseEvent<HTMLDivElement>) => {
    router.push(`http://localhost:3000/boards/${event.currentTarget.id}`);
  };
  const onClickDeleteBoard = (boardId: string) => {
    deleteBoard({
      variables: { boardId },
    });
  };
  return {
    onClickBoards,
    onClickDeleteBoard,
  };
};
