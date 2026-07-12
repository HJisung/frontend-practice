"use client";
import {
  DislikeBoardDocument,
  FetchBoardDocument,
  LikeBoardDocument,
} from "@/commons/graphql/graphql";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";

export const useBoardDetail = ({ boardId }: { boardId: string }) => {
  const router = useRouter();
  const [likeBoard] = useMutation(LikeBoardDocument, {
    refetchQueries: [
      {
        query: FetchBoardDocument,
        variables: { boardId },
      },
    ],
  });
  const [DisLikeBoard] = useMutation(DislikeBoardDocument, {
    refetchQueries: [
      {
        query: FetchBoardDocument,
        variables: { boardId },
      },
    ],
  });
  const onClickBoardEdit = () => {
    router.push(`/boards/${boardId}/edit`);
  };
  const onClickBoardList = () => {
    router.push(`/`);
  };
  const onClickLike = () => {
    likeBoard({
      variables: { boardId },
    });
  };
  const onClickDisLike = () => {
    DisLikeBoard({ variables: { boardId } });
  };
  return {
    onClickLike,
    onClickDisLike,
    onClickBoardList,
    onClickBoardEdit,
  };
};
