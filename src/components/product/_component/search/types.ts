import {
  Exact,
  FetchTravelproductsQuery,
  InputMaybe,
  Scalars,
} from "@/commons/graphql/graphql";
import { ApolloQueryResult } from "@apollo/client";
import { Dispatch, SetStateAction } from "react";

export interface IProductsListActionBarProps {
  refetch: (
    variables?:
      | Partial<
          Exact<{
            isSoldout?: InputMaybe<Scalars["Boolean"]["input"]>;
            search?: InputMaybe<Scalars["String"]["input"]>;
            page?: InputMaybe<Scalars["Int"]["input"]>;
          }>
        >
      | undefined,
  ) => Promise<ApolloQueryResult<FetchTravelproductsQuery>>;
  setKeyword: Dispatch<SetStateAction<string>>;
}
export interface IUseProductsListActionBarProps {
  refetch: (
    variables?:
      | Partial<
          Exact<{
            isSoldout?: InputMaybe<Scalars["Boolean"]["input"]>;
            search?: InputMaybe<Scalars["String"]["input"]>;
            page?: InputMaybe<Scalars["Int"]["input"]>;
          }>
        >
      | undefined,
  ) => Promise<ApolloQueryResult<FetchTravelproductsQuery>>;
  setKeyword: Dispatch<SetStateAction<string>>;
}
