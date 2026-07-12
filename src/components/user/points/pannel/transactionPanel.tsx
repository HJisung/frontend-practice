"use client";
import { FetchBoardsQuery } from "@/commons/graphql/graphql";
import { useBoardsList } from "./hook";
import styles from "./styles.module.css";
import Image from "next/image";

export default function TransactionPanel({
  data,
  keyword,
}: {
  data: FetchBoardsQuery | undefined;
  keyword: string;
}) {
  const { onClickBoards, onClickDeleteBoard } = useBoardsList();
  return (

      <div className={styles.boardsListContainer}>
        {/* 테이블 헤더 */}
        <div className={styles.tableFrame}>
          <div className={`${styles.tableNumber} ${styles.tableHeader}`}>
            번호
          </div>
          <div className={`${styles.tableTitle} ${styles.tableHeader}`}>
            제목
          </div>
          <div className={`${styles.tableWriter} ${styles.tableHeader}`}>
            작성자
          </div>
          <div className={`${styles.tableDate} ${styles.tableHeader}`}>
            날짜
          </div>
        </div>

        {/* 게시글 목록 리스트 */}
        {data?.fetchBoards.map((el) => (
          <div
            className={styles.tableFrame}
            key={el._id}
            id={el._id}
            onClick={onClickBoards}
          >
            <div className={styles.tableNumber}>{el._id.slice(4, 7)}</div>
            <div className={styles.tableTitle}>
              {el.title
                .replaceAll(keyword, `#@!#@!#${keyword}#@!#@!#`)
                .split("#@!#@!#")
                .map((el, idx) => (
                  <span
                    key={`${el}_${idx}`}
                    className={`${styles.tableTitle} ${styles.tableHeader}`}
                    style={{ color: el === keyword ? "red" : "black" }}
                    
                  >
                    {el}
                  </span>
                ))}
            </div>
            <div className={styles.tableWriter}>{el.writer}</div>
            <div className={styles.tableDate}>{el.createdAt.slice(0, 10)}</div>
            <Image
              src={"/assets/delete.png"}
              alt="사진 추가"
              className={styles.deleteBtn}
              width={0}
              height={0}
              sizes="100vw"
              onClick={(e) => {
                e.stopPropagation();
                onClickDeleteBoard(el._id);
              }}
            />
          </div>
        ))}
      </div>
  );
}
