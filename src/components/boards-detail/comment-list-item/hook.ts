import {
  DeleteBoardCommentDocument,
  FetchBoardCommentsDocument,
  Scalars,
} from "@/commons/graphql/graphql";
import { ApolloError, useMutation } from "@apollo/client";
import { ChangeEvent, useState } from "react";

export const useCommentItem = ({ boardId }: { boardId: string }) => {
  // const [isModalOpen, setIsModalOpen] = useState(false);
  type ModalType = "none" | "password" | "error";
  const [isEdit, setIsEdit] = useState(false);
  const [modalType, setModalType] = useState<ModalType>("none");

  const isModalOpen = modalType !== "none";
  const [error, setError] = useState("");

  const [deleteBoardComment] = useMutation(DeleteBoardCommentDocument);

  const [password, setPassword] = useState("");

  const onChangePassword = (event: ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };
  const handleModalClose = () => {
    setModalType("none");
  };
  const handleModalError = () => {
    setError("");
    setModalType("none");
  };

  const onClickCommentDel = async (boardCommentId: Scalars["ID"]["input"]) => {
    try {
      await deleteBoardComment({
        variables: {
          password,
          boardCommentId,
        },
        refetchQueries: [
          {
            query: FetchBoardCommentsDocument,
            variables: { boardId },
          },
        ],
      });
      handleModalClose();
    } catch (error) {
      if (error instanceof ApolloError) {
        //비밀번호가 틀리면 안에 내용을 조건부 랜더링으로 교체 하기 때문에 새로운 모달을 열 필요가 없음
        const message = error.graphQLErrors[0]?.message;
        console.log(error);
        if (message?.includes("비밀번호")) {
          setError("비밀번호가 틀렸습니다.");
        } else {
          setError(message ?? "수정 중 오류가 발생했습니다.");
        }
        setModalType("error");
      }
    }
  };
  return {
    modalType,
    setIsEdit,
    isEdit,
    isModalOpen,
    error,
    onChangePassword,
    handleModalError,
    onClickCommentDel,
    handleModalClose,
    setModalType,
  };
};
