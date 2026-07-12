export type CommentMode =
  | "questionCreate" // 문의하기
  | "questionEdit" // 문의 수정하기
  | "answerCreate" // 문의답변하기
  | "answerEdit"; // 답변 수정하기
export interface ICommentWriteProps {
  mode: CommentMode;
  travelproductId: string;

  onSuccess?: () => void;
  data?: {
    _id: string;
    contents?: string;
    email: string;
    // 필요하면 user 등 추가
  } | null;
  Id?: string;
}
