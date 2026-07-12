"use client";

import Image from "next/image";
import CommentWrite from "../comment-write";
import { MouseEvent, useState } from "react";

import styles from "./styles.module.css";
import { CloseOutlined } from "@ant-design/icons";
import {
  DeleteTravelproductQuestionAnswerDocument,
  FetchTravelproductQuestionAnswersDocument,
  FetchTravelproductQuestionAnswersQuery,
} from "@/commons/graphql/graphql";
import { ApolloError, useMutation } from "@apollo/client";
import { UserProfile } from "@/ui/avatar";

export default function AnswerItem({
  travelproductId,
  el,
  commentWriter,
  travelproductQuestionId,
}: {
  travelproductId: string;
  el: FetchTravelproductQuestionAnswersQuery["fetchTravelproductQuestionAnswers"][0];
  commentWriter: string;
  travelproductQuestionId: string;
}) {
  const [deleteTravelproductQuestionAnswer] = useMutation(
    DeleteTravelproductQuestionAnswerDocument,
  );
  const [isAnswerEdit, setIsAnswerEdit] = useState(false);

  const onClickAnswerDel = async (event: MouseEvent<HTMLButtonElement>) => {
    try {
      await deleteTravelproductQuestionAnswer({
        variables: {
          travelproductQuestionAnswerId: event.currentTarget.id,
        },
        refetchQueries: [
          {
            query: FetchTravelproductQuestionAnswersDocument,
            variables: { page: 1, travelproductQuestionId },
          },
        ],
        awaitRefetchQueries: true,
      });
    } catch (error) {
      if (error instanceof ApolloError) {
        //비밀번호가 틀리면 안에 내용을 조건부 랜더링으로 교체 하기 때문에 새로운 모달을 열 필요가 없음
        const message = error.graphQLErrors[0]?.message;
        console.log(message);
      }
    }
  };
  return (
    <>
      {isAnswerEdit ? (
        <div className="flex gap-3 pb-3 ">
          <div className="relative w-3 aspect-square pt-3 ">
            <Image
              src="/assets/answer.png"
              className="w-3 h-3 "
              width={0}
              height={0}
              sizes="100vw"
              alt="아이콘"
            />
          </div>
          {/* // 문의 수정하기 */}
          <CommentWrite
            mode="answerEdit"
            travelproductId={travelproductId}
            onSuccess={() => {
              // 수정 성공 시: refetch + 수정 모드 종료
              // refetch({ boardId: boardId });
              setIsAnswerEdit(false);
            }}
            data={{
              _id: el._id,
              contents: el.contents,
              email: el.user.email,
            }}
          />
        </div>
      ) : (
        <div className="flex gap-3 ">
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
          <div className="flex flex-col gap-4 w-full border-[#e4e4e4] border-t pt-3 border-dotted">
            <div className="flex items-center justify-between">
              <UserProfile name={el.user.name} size={24} />
              {commentWriter === el.user.email && (
                <div className={styles.commentInfoRight}>
                  <Image
                    src="/assets/pencil.png"
                    className={styles.commentEdit}
                    onClick={() => setIsAnswerEdit(true)}
                    width={0}
                    height={0}
                    sizes="100vw"
                    alt="아이콘"
                  />
                  <button
                    id={el._id}
                    className={styles.commentDelBtn}
                    onClick={onClickAnswerDel}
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
          </div>
        </div>
      )}
    </>
  );
}
