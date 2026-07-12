"use client";
import CommentWrite from "../comment-write";
import Image from "next/image";
import { useCommentItem } from "./hook";
import { FetchTravelproductQuestionsQuery } from "@/commons/graphql/graphql";
import styles from "./styles.module.css";
import { CloseOutlined } from "@ant-design/icons";
import InfiniteScroll from "react-infinite-scroll-component";

import AnswerItem from "./answerItem";
export default function CommentListItem({
  el,
  travelproductId,
  commentWriter,
  isWriter,
}: {
  el: FetchTravelproductQuestionsQuery["fetchTravelproductQuestions"][0];
  travelproductId: string;
  commentWriter: string;
  isWriter: boolean;
}) {
  const {
    isEdit,
    isAnswer,
    setIsAnswer,
    setIsEdit,
    onClickCommentDel,
    data,
    onNext,
    hasMore,
  } = useCommentItem({
    travelproductId,
    travelproductQuestionId: el._id,
  });
  const travelproductQuestionId = el._id;
  return (
    <div className="flex flex-col gap-6 border-b pb-3 border-[#e4e4e4]">
      {isEdit ? (
        // 문의 수정하기
        <CommentWrite
          mode="questionEdit"
          travelproductId={travelproductId}
          onSuccess={() => {
            // 수정 성공 시: refetch + 수정 모드 종료
            // refetch({ boardId: boardId });
            setIsEdit(false);
          }}
          data={{
            _id: el._id,
            contents: el.contents,
            email: el.user.email,
          }}
        />
      ) : (
        <div className={styles.commentFrame}>
          <div className={styles.commentInfo}>
            <div className={styles.commentInfoLeft}>
              <Image
                src="/assets/profile_image.png"
                className={styles.commentWriterIcon}
                width={0}
                height={0}
                sizes="100vw"
                alt="아이콘"
              />
              <div className={styles.commentWriter}>{el.user.name}</div>
            </div>
            {commentWriter === el.user.email && (
              <div className={styles.commentInfoRight}>
                <Image
                  src="/assets/pencil.png"
                  className={styles.commentEdit}
                  onClick={() => setIsEdit(true)}
                  width={0}
                  height={0}
                  sizes="100vw"
                  alt="아이콘"
                />
                <button
                  id={el._id}
                  className={styles.commentDelBtn}
                  onClick={onClickCommentDel}
                >
                  <CloseOutlined />
                </button>
              </div>
            )}
          </div>

          <div className={styles.commentContents}>{el.contents}</div>
          <div className={styles.commentCreatedAt}>
            {el.user.createdAt.slice(0, 10)}
          </div>
          {isWriter && (
            <div
              className="relative flex items-center gap-2 cursor-pointer"
              onClick={() => setIsAnswer(true)}
            >
              <Image
                src="/assets/comment.png"
                className="w-5 aspect-square"
                width={0}
                height={0}
                sizes="100vw"
                alt="아이콘"
              />
              답변하기
            </div>
          )}
        </div>
      )}
      {/* 답변목록 */}
      <div className="flex flex-col gap-3 pl-6 w-[781px] xl:w-[1280px]">
        {isAnswer ? (
          <div className="flex gap-3">
            <div className="relative w-3 aspect-square pt-3">
              <Image
                src="/assets/answer.png"
                className="w-3 h-3 "
                width={0}
                height={0}
                sizes="100vw"
                alt="아이콘"
              />
            </div>
            <CommentWrite
              mode="answerCreate"
              travelproductId={travelproductId}
              onSuccess={() => {
                // 수정 성공 시: refetch + 수정 모드 종료
                // refetch({ boardId: boardId });
                setIsAnswer(false);
              }}
              data={{
                _id: el._id,
                email: el.user.email,
              }}
            />
          </div>
        ) : (
          ""
        )}
        <InfiniteScroll
          next={onNext}
          hasMore={hasMore}
          loader={<div>loading</div>}
          dataLength={data?.fetchTravelproductQuestionAnswers.length ?? 0}
        >
          <div className="flex flex-col gap-4">
            {data?.fetchTravelproductQuestionAnswers.map((el) => {
              // console.log(data);
              return (
                <div key={el._id}>
                  <AnswerItem
                    travelproductId={travelproductId}
                    el={el}
                    commentWriter={commentWriter}
                    travelproductQuestionId={travelproductQuestionId}
                  />
                </div>
              );
            })}
          </div>
        </InfiniteScroll>
      </div>
    </div>
  );
}

{
  /* <CommentListItem
  el={el}
  travelproductId={travelproductId}
  commentWriter={commentWriter}
/> */
}
