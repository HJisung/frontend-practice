import { ChangeEvent, useEffect, useRef, useState } from "react";
import { ApolloError, useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";
import { IUseBoardsWrite } from "./types";
import {
  BoardAddressInput,
  CreateBoardDocument,
  CreateBoardInput,
  // FetchBoardsDocument,
  // FetchBoardDocument,
  InputMaybe,
  UpdateBoardDocument,
  UpdateBoardMutationVariables,
} from "@/commons/graphql/graphql";
import { Address } from "react-daum-postcode";
import { checkValidationFile } from "@/commons/libraries/vaildation--board-file";
import { UPLOAD_FILE } from "./queries";

export const useBoardsWrite = ({ isEdit, boardId, data }: IUseBoardsWrite) => {
  const [password, setPassword] = useState("");
  const [createBoardInputs, setCreateBoardInputs] = useState({
    writer: "",
    title: "",
    contents: "",
  });
  const [updateBoardInputs, setUpdateBoardInputs] = useState({});
  // BoardAddressInput
  const [boardAddress, setBoardAddress] = useState<
    InputMaybe<BoardAddressInput>
  >({});

  type ModalType = "none" | "address" | "error";

  const [modalType, setModalType] = useState<ModalType>("none");

  const isModalOpen = modalType !== "none";
  // const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState("");
  const [images, setImages] = useState<string[]>(Array(3).fill(""));
  const [isImageChanged, setIsImageChanged] = useState(false);
  const fileRefs = useRef<(HTMLInputElement | null)[]>(Array(3).fill(null));
  const [uploadFile] = useMutation(UPLOAD_FILE);

  const [createBoard] = useMutation(CreateBoardDocument);
  const [updateBoard] = useMutation(UpdateBoardDocument);

  const router = useRouter();

  const isDisabled =
    !createBoardInputs.writer ||
    !password ||
    !createBoardInputs.title ||
    !createBoardInputs.contents;

  const isEditDisabled =
    !Object.keys(updateBoardInputs).length &&
    !Object.keys(boardAddress ?? {}).length &&
    !isImageChanged;
  const disabled = isEdit ? isEditDisabled : isDisabled;

  // 수정 페이지에서만 동작
  useEffect(() => {
    if (!isEdit) return;
    if (!data?.fetchBoard.images) return;

    // 이미 사용자가 뭔가 수정 중이면 덮어쓰지 않게 방지(선택사항)
    setImages((prev) => {
      if (prev.some(Boolean)) return prev;

      const base = Array(3).fill("");
      data?.fetchBoard.images?.forEach((url, i) => {
        if (i < 3 && url) base[i] = url;
      });
      return base;
    });
  }, [isEdit, data]);

  const onChangePassword = (event: ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };
  const onChangeWriteBoardInput = (
    event: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>,
  ) => {
    if (isEdit) {
      setUpdateBoardInputs((prev) => ({
        ...prev,
        [event.target.id]: event.target.value,
      }));
    }
    setCreateBoardInputs((prev) => ({
      ...prev,
      [event.target.id]: event.target.value,
    }));
  };

  const onChangeAddressDetail = (event: ChangeEvent<HTMLInputElement>) => {
    setBoardAddress({ ...boardAddress, addressDetail: event.target.value });
  };

  const handleModalClose = () => {
    setModalType("none");
  };
  const handleModalError = () => {
    setError("");
    setModalType("none");
  };
  const handleComplete = (data: Address) => {
    // console.log(data);
    setBoardAddress((prev) => ({
      ...prev,
      zipcode: data.zonecode,
      address: data.address,
    }));
    // console.log(data);
    // console.log(data.zonecode);
    setModalType("none");
  };
  const onChangeImages = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // console.log("onChangeImages실행된");
    const isValid = checkValidationFile(file);
    if (!isValid) return;

    const result = await uploadFile({
      variables: {
        file,
      },
    });
    // console.log("inpurt change", result);
    const newUrl = result.data.uploadFile.url;
    const index = Number(e.target.id);
    setImages((prev) => prev.map((el, i) => (i === index ? newUrl : el)));
    setIsImageChanged(true);
  };

  const onClickImage = (idx: number) => {
    const input = fileRefs.current[idx];
    if (!input) return;

    // 클릭 전에 value 비우기
    input.value = "";
    fileRefs.current[idx]?.click();
  };

  const onDeleteImage = (idx: number) => {
    setImages((prev) => prev.map((el, i) => (i === idx ? "" : el)));
    setIsImageChanged(true);
  };
  const onClickBoardSubmit = async () => {
    try {
      const createBoardInput: CreateBoardInput = {
        password,
        ...createBoardInputs,
      };
      if (boardAddress) createBoardInput.boardAddress = { ...boardAddress };
      if (images && images.length > 0) {
        createBoardInput.images = images.filter((url) => url !== ""); // 배열 그대로 넣기
        // 또는 빈 문자열 제거:
        // createBoardInput.images = images.filter((url) => url !== "");
      }
      console.log("onclicksubmit:", images);
      const result = await createBoard({
        variables: {
          createBoardInput,
        },
        // ,refetchQueries: [
        //         {
        //           query: FetchBoardsDocument,
        //           variables: { page:1 },
        //         },
        //       ],
      });
      // console.log(result);
      router.push(
        `http://localhost:3000/boards/${result.data?.createBoard._id}`,
      );
    } catch (error) {
      console.log(error);
    }
  };

  const onClickBoardUpdate = async () => {
    try {
      const updateInput: UpdateBoardMutationVariables = {
        updateBoardInput: { ...updateBoardInputs },
        password,
        boardId: boardId ?? "",
      };
      if (Object.keys(boardAddress ?? {}).length) {
        updateInput.updateBoardInput.boardAddress = { ...boardAddress };
      }
      if (images)
        updateInput.updateBoardInput.images = images.filter(
          (url) => url !== "",
        );
      console.log("updateboard:", images);
      // console.log("updateInput", updateInput);
      await updateBoard({
        variables: updateInput,
      });

      router.push(`/boards/${boardId}`);
    } catch (error) {
      if (error instanceof ApolloError) {
        const message = error.graphQLErrors[0]?.message;
        // console.log(error);
        if (message?.includes("비밀번호")) {
          setError("비밀번호가 틀렸습니다.");
        } else {
          setError(message ?? "수정 중 오류가 발생했습니다.");
        }
        setModalType("error");
      }
    }
  };

  const onClickBoardWrite = () => {
    if (isEdit) {
      onClickBoardUpdate();
    } else {
      onClickBoardSubmit();
    }
  };

  return {
    error,
    boardId,
    isModalOpen,
    disabled,
    onChangeWriteBoardInput,
    onChangePassword,
    onClickBoardWrite,
    handleModalClose,
    onChangeAddressDetail,
    boardAddress,
    handleModalError,
    handleComplete,
    setModalType,
    modalType,
    onChangeImages,
    fileRefs,
    onClickImage,
    images,
    onDeleteImage,
  };
};
