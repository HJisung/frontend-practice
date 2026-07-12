import {
  FetchTravelproductQuestionsDocument,
  FetchUserLoggedInDocument,
} from "@/commons/graphql/graphql";
import { useQuery } from "@apollo/client";
import { useEffect, useState } from "react";

export const useCommentList = ({
  travelproductId,
}: {
  travelproductId: string;
}) => {
  const { data, fetchMore } = useQuery(FetchTravelproductQuestionsDocument, {
    variables: {
      page: 1,
      travelproductId,
    },
    fetchPolicy: "network-only", // 진단용
    nextFetchPolicy: "cache-first",
  });
  const { data: dataUser } = useQuery(FetchUserLoggedInDocument);
  const [hasMore, setHasMore] = useState(true);
  const [commentWriter, setCommentWriter] = useState("");

  useEffect(() => {
    if (!data) return;
    if (data.fetchTravelproductQuestions.length < 10) {
      setHasMore(false);
    }
    setCommentWriter(dataUser?.fetchUserLoggedIn.email ?? "");
  }, [data]);

  const onNext = async () => {
    if (!data) return;

    // console.log("start");
    const nextPage =
      Math.floor((data?.fetchTravelproductQuestions.length ?? 10) / 10) + 1;

    const result = await fetchMore({
      variables: {
        page: nextPage,
        travelproductId,
      },
    });

    // console.log(result);
    if (result.data.fetchTravelproductQuestions.length < 10) {
      // console.log("bug");
      setHasMore(false);
    }
  };
  return {
    data,
    hasMore,
    onNext,
    commentWriter,
  };
};
