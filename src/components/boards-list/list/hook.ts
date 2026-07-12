import {
  DeleteBoardDocument,
  FetchBoardsCountDocument,
  FetchBoardsDocument,
} from "@/commons/graphql/graphql";
import { useMutation, useQuery } from "@apollo/client";
import { useRouter } from "next/navigation";
import { MouseEvent, useState } from "react";

export const useBoardsList = () => {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const pageSize = 10;
  

  const { data, refetch } = useQuery(FetchBoardsDocument, {
    variables: {
      page,
      search: keyword || undefined,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
    },
    fetchPolicy: "cache-and-network",
    nextFetchPolicy: "cache-first",
  });

  const { data: dataBoardsCount } = useQuery(FetchBoardsCountDocument, {
    variables: {
      search: keyword || undefined,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
    },
  });

  const boardPageMaxed = Math.ceil(
    (dataBoardsCount?.fetchBoardsCount ?? pageSize) / pageSize,
  );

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
    data,
    refetch,
    boardPageMaxed,
    onClickBoards,
    onClickDeleteBoard,
    page,
    keyword,
    setPage,
    setKeyword,
    setStartDate,
    setEndDate
  };
};
