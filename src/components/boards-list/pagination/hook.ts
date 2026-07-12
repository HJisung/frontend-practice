import { MouseEvent, useState } from "react";
import { IBoardsListPaginationProps } from "./types";

export const usePagination = ({
  setPage,
  page,
  paginationSize,
  boardPageMaxed,
  refetch,
}: IBoardsListPaginationProps) => {
  const [paginationNum, setPaginationNum] = useState(1);

  const onClickPage = (event: MouseEvent<HTMLDivElement>) => {
    refetch({ page: Number(event.currentTarget.id) });
    setPage(Number(event.currentTarget.id));
  };
  const onClickPrevPage = () => {
    if (paginationNum === 1) return;
    if (paginationNum - paginationSize <= 0) {
      setPage(1);
      setPaginationNum(1);
      return;
    }

    setPage(Math.floor((page - 1) / paginationSize) * paginationSize);
    // setPage(page - (page % 5 === 0 ? 5 : page % 5));
    setPaginationNum(paginationNum - paginationSize);
  };
  const onClickNextPage = () => {
    if (paginationNum + paginationSize > boardPageMaxed) return;

    setPage(page + (paginationSize - (page % paginationSize) + 1));
    setPaginationNum(paginationNum + paginationSize);
  };
  return {
    paginationNum,
    onClickPage,
    onClickPrevPage,
    onClickNextPage,
  };
};
