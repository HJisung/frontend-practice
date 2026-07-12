import { FetchBoardCommentsQuery } from "@/commons/graphql/graphql";

export interface ICommentWriteProps {
  isEdit: boolean;
  boardId: string;
  onSuccess?: () => void;
  data?: FetchBoardCommentsQuery["fetchBoardComments"][0];
}
