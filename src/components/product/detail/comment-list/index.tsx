"use client";

import styles from "./styles.module.css";
import { useCommentList } from "./hook";

import CommentListItem from "../comment-list-item";
import InfiniteScroll from "react-infinite-scroll-component";

export default function CommentsList({
  travelproductId,
  isWriter,
}: {
  travelproductId: string;
  isWriter: boolean;
}) {
  const { data, hasMore, onNext, commentWriter } = useCommentList({
    travelproductId,
  });
  return (
    <div className={styles.commentsListBody}>
      <InfiniteScroll
        next={onNext}
        hasMore={hasMore}
        loader={<div>loading</div>}
        dataLength={data?.fetchTravelproductQuestions.length ?? 0}
      >
        {data?.fetchTravelproductQuestions.map((el) => {
          console.log(data);
          return (
            <div key={el._id}>
              <CommentListItem
                el={el}
                travelproductId={travelproductId}
                commentWriter={commentWriter}
                isWriter={isWriter}
              />
            </div>
          );
        })}
      </InfiniteScroll>
    </div>
  );
}
