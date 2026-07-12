import { ChangeEvent, useState } from "react";
import { ICommentWriteProps } from "./types";
import { ApolloError, useMutation } from "@apollo/client";
import {
  CreateBoardCommentDocument,
  FetchBoardCommentsDocument,
  UpdateBoardCommentDocument,
  UpdateBoardCommentMutationVariables,
} from "@/commons/graphql/graphql";

export const useCommentWrite = ({
  isEdit,
  onSuccess,
  boardId,
  data,
}: ICommentWriteProps) => {
  const MAX_LENGTH = 100;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState("");
  const [writer, setWriter] = useState(data?.writer ?? "");
  const [password, setPassword] = useState("");
  const [rating, setRating] = useState(data?.rating ?? 0);
  const [contents, setContents] = useState(data?.contents ?? "");
  const [createBoardComment] = useMutation(CreateBoardCommentDocument);
  const [updateBoardComment] = useMutation(UpdateBoardCommentDocument);
  const isEditDisabled = !writer && !password && !contents;
  const isDisabled = !writer || !password || !contents;

  const onChangeWriter = (event: ChangeEvent<HTMLInputElement>) => {
    setWriter(event.target.value);
  };
  const onChangePassword = (event: ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };
  const onChangeContents = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const text = event.target.value;

    if (text.length > MAX_LENGTH) return;
    setContents(text);
  };

  const onClickCommentSubmit = async () => {
    await createBoardComment({
      variables: {
        createBoardCommentInput: {
          writer,
          password,
          contents,
          rating,
        },
        boardId,
      },
      refetchQueries: [
        {
          query: FetchBoardCommentsDocument,
          variables: { page: 1, boardId },
        },
      ],
    });
    setRating(0.0);
    setContents("");
    setWriter("");
    setPassword("");
  };

  const onClickCommentUpdate = async () => {
    try {
      if (!boardId) return;

      const updateCommentInput: UpdateBoardCommentMutationVariables = {
        updateBoardCommentInput: {},
        password,
        boardCommentId: data?._id as string,
      };

      if (contents)
        updateCommentInput.updateBoardCommentInput.contents = contents;
      if (rating) updateCommentInput.updateBoardCommentInput.rating = rating;

      await updateBoardComment({
        variables: updateCommentInput,
        refetchQueries: [
          { query: FetchBoardCommentsDocument, variables: { boardId } },
        ],
        awaitRefetchQueries: true,
      });

      onSuccess?.(); // setEditingId(null)
    } catch (error) {
      if (error instanceof ApolloError) {
        const message = error.graphQLErrors[0]?.message;
        console.log(error);

        if (message?.includes("비밀번호")) {
          setError("비밀번호가 틀렸습니다.");
        } else {
          setError(message ?? "수정 중 오류가 발생했습니다.");
        }
        handleModalOpen();
      }
    }
  };
  const handleModalOpen = () => {
    setIsModalOpen((prev) => !prev);
  };
  const handleCommentClick = () => {
    if (isEdit) {
      onClickCommentUpdate();
    } else {
      onClickCommentSubmit();
    }
  };
  return {
    MAX_LENGTH,
    writer,
    password,
    rating,
    setRating,
    disabled: isEdit ? isEditDisabled : isDisabled,
    contents,
    onChangeWriter,
    onChangePassword,
    onChangeContents,
    handleCommentClick,
    handleModalOpen,
    isModalOpen,
    error,
  };
};
