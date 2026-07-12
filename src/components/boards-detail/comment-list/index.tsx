"use client";

import styles from "./styles.module.css";
import { useCommentList } from "./hook";

import CommentListItem from "../comment-list-item";
import InfiniteScroll from "react-infinite-scroll-component";

export default function CommentsList({ boardId }: { boardId: string }) {
  const { data, hasMore, onNext } = useCommentList({ boardId });
  return (
    
      <div className={styles.commentsListBody}>
        <InfiniteScroll
          next={onNext}
          hasMore={hasMore}
          loader={<div>loading</div>}
          dataLength={data?.fetchBoardComments.length ?? 0}
        >
          {data?.fetchBoardComments.map((el) => {
            console.log(data);
            return (
              <div key={el._id}>
                <CommentListItem el={el} boardId={boardId} />
              </div>
            );
          })}
        </InfiniteScroll>
      </div>
    
  );
}
