import styles from "./styles.module.css";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { usePagination } from "./hook";
import { IBoardsListPaginationProps } from "./types";

export default function BoardPagination({
  page,
  setPage,
  paginationSize,
  boardPageMaxed,
  refetch,
}: IBoardsListPaginationProps) {
  const { paginationNum, onClickPage, onClickPrevPage, onClickNextPage } =
    usePagination({
      refetch,
      setPage,
      page,
      paginationSize,
      boardPageMaxed,
    });

  return (
    <div className={styles.boardPaginationWrapper}>
      <LeftOutlined
        onClick={onClickPrevPage}
        style={{ color: paginationNum === 1 ? "gray" : "black" }}
      />
      {Array(paginationSize)
        .fill(0)
        .map(
          (_, idx) =>
            boardPageMaxed >= idx + paginationNum && (
              <div
                key={idx}
                id={String(idx + paginationNum)}
                className={`${styles.BoardPaginationItem} ${
                  page === idx + paginationNum && styles.selectItem
                }`}
                onClick={onClickPage}
              >
                {idx + paginationNum}
              </div>
            )
        )}
      <RightOutlined
        onClick={onClickNextPage}
        style={{ color: boardPageMaxed - 5 < paginationNum ? "gray" : "black" }}
      />
    </div>
  );
}
