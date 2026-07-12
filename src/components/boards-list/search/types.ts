import {
  Exact,
  FetchBoardsQuery,
  InputMaybe,
  Scalars,
} from "@/commons/graphql/graphql";
import { ApolloQueryResult } from "@apollo/client";
import { Dispatch, SetStateAction } from "react";

export interface IBoardsListActionBarProps {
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
  setKeyword: Dispatch<SetStateAction<string>>;
  setStartDate: Dispatch<SetStateAction<string>>;
  setEndDate: Dispatch<SetStateAction<string>>;
}
export interface IUseBoardsListActionBarProps {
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
  setKeyword: Dispatch<SetStateAction<string>>;
}
