"use client";

import styles from "./styles.module.css";
import Image from "next/image";
import { HeartOutlined } from "@ant-design/icons";
import { FetchBoardsOfTheBestDocument } from "@/commons/graphql/graphql";

import { useHotBoard } from "./hooks";
import { useQuery } from "@apollo/client";

export default function HotBoard() {
  const { onClickBoards } = useHotBoard();
  const { data } = useQuery(FetchBoardsOfTheBestDocument);
  return (
    <div className={styles.HotBoardFrame}>
      <div className={styles.HotBoardHeader}>오늘 핫한 트립토크</div>
      <div className={styles.HotBoardsListFrame}>
        {data?.fetchBoardsOfTheBest.map((el) => (
          <div
            key={el._id}
            id={el._id}
            className={styles.HotBoardsListItem}
            onClick={onClickBoards}
          >
            {el.images ? (
              <Image
                src={`https://storage.googleapis.com/${el.images}`}
                alt="사진 추가"
                className={styles.HotBoardsListItemImg}
                width={0}
                height={0}
                sizes="100vw"
              />
            ) : (
              <div className={styles.HotBoardsListItemImg}></div>
            )}
            <div className={styles.HotBoardsListItemInfo}>
              <div className={styles.HotBoardsListItemInfoTop}>
                <div className={styles.HotBoardsListItemInfoTitle}>
                  {el.title}
                </div>
                <div className={styles.HotBoardsListItemInfoUserFrame}>
                  <Image
                    src={"/assets/profile_image.png"}
                    alt="사진 추가"
                    className={styles.HotBoardsListItemInfoImg}
                    width={0}
                    height={0}
                    sizes="100vw"
                  />
                  <div className={styles.HotBoardsListItemInfoUserName}>
                    {el.writer}
                  </div>
                </div>
              </div>
              <div className={styles.HotBoardsListItemInfoBottom}>
                <div className={styles.HotBoardsListItemInfoLikeFrame}>
                  <HeartOutlined
                    style={{ color: "#f66a6a", fontSize: "24px" }}
                  />
                  <div className={styles.HotBoardsListItemInfoLikeCount}>
                    {el.likeCount}
                  </div>
                </div>
                <div className={styles.HotBoardsListItemInfoDate}>
                  {el.createdAt.slice(0, 10)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
