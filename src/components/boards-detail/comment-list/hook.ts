import { FetchBoardCommentsDocument } from "@/commons/graphql/graphql";
import { useQuery } from "@apollo/client";
import { useEffect, useState } from "react";

export const useCommentList = ({ boardId }: { boardId: string }) => {
  const { data, fetchMore } = useQuery(FetchBoardCommentsDocument, {
    variables: {
      page: 1,
      boardId,
    },
  });

  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    if (!data) return;
    if (data.fetchBoardComments.length < 10) {
      setHasMore(false);
    }
  }, [data]);

  const onNext = async () => {
    if (!data) return;

    // console.log("start");
    const nextPage =
      Math.floor((data?.fetchBoardComments.length ?? 10) / 10) + 1;

    const result = await fetchMore({
      variables: {
        page: nextPage,
        boardId,
      },
      updateQuery: (prev, { fetchMoreResult }) => {
        if (!fetchMoreResult) return prev;
        return {
          ...prev,
          fetchBoardComments: [
            ...prev.fetchBoardComments,
            ...fetchMoreResult.fetchBoardComments,
          ],
        };
      },
    });

    // console.log(result);
    if (result.data.fetchBoardComments.length < 10) {
      // console.log("bug");
      setHasMore(false);
    }
  };
  return {
    data,
    hasMore,
    onNext,
  };
};
