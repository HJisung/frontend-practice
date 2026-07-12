import {
  DeleteTravelproductQuestionDocument,
  FetchTravelproductQuestionAnswersDocument,
  FetchTravelproductQuestionsDocument,
} from "@/commons/graphql/graphql";
import { ApolloError, useMutation, useQuery } from "@apollo/client";
import { MouseEvent, useEffect, useState } from "react";

export const useCommentItem = ({
  travelproductId,
  travelproductQuestionId,
}: {
  travelproductId?: string;
  travelproductQuestionId?: string;
}) => {
  const [isEdit, setIsEdit] = useState(false);

  const [isAnswer, setIsAnswer] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const { data, fetchMore } = useQuery(
    FetchTravelproductQuestionAnswersDocument,
    {
      variables: {
        page: 1,
        travelproductQuestionId: travelproductQuestionId ?? "",
      },
      fetchPolicy: "network-only", // 진단용
      nextFetchPolicy: "cache-first",
    },
  );
  const [deleteTravelproductQuestion] = useMutation(
    DeleteTravelproductQuestionDocument,
  );

  useEffect(() => {
    if (!data) return;
    if (data.fetchTravelproductQuestionAnswers.length < 10) {
      setHasMore(false);
    }
  }, [data]);

  const onNext = async () => {
    if (!data) return;

    // console.log("start");
    const nextPage =
      Math.floor((data?.fetchTravelproductQuestionAnswers.length ?? 10) / 10) +
      1;

    const result = await fetchMore({
      variables: {
        page: nextPage,
        travelproductId,
      },
    });

    // console.log(result);
    if (result.data.fetchTravelproductQuestionAnswers.length < 10) {
      // console.log("bug");
      setHasMore(false);
    }
  };

  const onClickCommentDel = async (event: MouseEvent<HTMLButtonElement>) => {
    try {
      await deleteTravelproductQuestion({
        variables: {
          travelproductQuestionId: event.currentTarget.id,
        },
        refetchQueries: [
          {
            query: FetchTravelproductQuestionsDocument,
            variables: { page: 1, travelproductId },
          },
        ],
      });
    } catch (error) {
      if (error instanceof ApolloError) {
        //비밀번호가 틀리면 안에 내용을 조건부 랜더링으로 교체 하기 때문에 새로운 모달을 열 필요가 없음
        const message = error.graphQLErrors[0]?.message;
        console.log(message);
      }
    }
  };
  return {
    isEdit,
    isAnswer,
    setIsAnswer,

    setIsEdit,
    onClickCommentDel,

    data,
    onNext,
    hasMore,
  };
};
