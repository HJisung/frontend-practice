import {
  Exact,
  FetchBoardsQuery,
  InputMaybe,
  Scalars,
} from "@/commons/graphql/graphql";
import { ApolloQueryResult } from "@apollo/client";
import { Dispatch, SetStateAction } from "react";

export interface IBoardsListPaginationProps {
  refetch: (
    variables?:
      | Partial<
          Exact<{
            page?: InputMaybe<Scalars["Int"]["input"]>;
            search?: InputMaybe<Scalars["String"]["input"]>;
          }>
        >
      | undefined
  ) => Promise<ApolloQueryResult<FetchBoardsQuery>>;
  page: number;
  setPage: Dispatch<SetStateAction<number>>;
  paginationSize: number;
  boardPageMaxed: number;
}
