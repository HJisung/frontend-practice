import {
  FetchBoardQuery,
  UpdateBoardDocument,
} from "@/commons/graphql/graphql";

import { useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { updateBoardSchema, UpdateBoardSchemaInput } from "../schema";
import { zodResolver } from "@hookform/resolvers/zod";
import BoardWrite from "..";
import { useEffect } from "react";
import { pickDirty } from "@/components/product/write/form/UpdateProductForm";

export default function UpdateBoardForm({
  boardId,
  data,
}: {
  boardId: string;
  data: FetchBoardQuery | undefined;
}) {
  const router = useRouter();
  const [updateBoard] = useMutation(UpdateBoardDocument);

  const form = useForm<UpdateBoardSchemaInput>({
    resolver: zodResolver(updateBoardSchema),
    mode: "onChange",
    defaultValues: {
      writer: data?.fetchBoard.writer ?? "",
      password: "",
      title: data?.fetchBoard.title,
      contents: data?.fetchBoard.contents,
      boardAddress: {
        zipcode: data?.fetchBoard?.boardAddress?.zipcode ?? "",
        address: data?.fetchBoard?.boardAddress?.address ?? "",
        addressDetail: data?.fetchBoard?.boardAddress?.addressDetail ?? "",
      },
      youtubeUrl: data?.fetchBoard.youtubeUrl ?? "",
      images: data?.fetchBoard.images ?? [],
    },
  });

  const { reset } = form;
  useEffect(() => {
    if (!data?.fetchBoard) return;

    reset({
      writer: data.fetchBoard.writer ?? "",
      password: "",
      title: data.fetchBoard.title,
      contents: data.fetchBoard.contents,
      boardAddress: {
        zipcode: data?.fetchBoard?.boardAddress?.zipcode ?? "",
        address: data?.fetchBoard?.boardAddress?.address ?? "",
        addressDetail: data?.fetchBoard?.boardAddress?.addressDetail ?? "",
      },
      youtubeUrl: data?.fetchBoard.youtubeUrl ?? "",
      images: data?.fetchBoard.images ?? [],
    });
  }, [data, reset]);

  const onSubmit = async (data: UpdateBoardSchemaInput) => {
    const { writer, password, ...rest } = data;
    // RHF가 추적한 "변경된 필드" 정보
    const dirty = form.formState.dirtyFields;
    console.log(writer);
    // dirty 필드만 추출한 update input 변겹값만 뽑음
    const updateInput = pickDirty(data, dirty) as UpdateBoardSchemaInput;

    // 변경된 게 하나도 없으면 막기
    if (!updateInput || Object.keys(updateInput).length === 0) {
      alert("변경된 내용이 없습니다.");
      return;
    }

    try {
      await updateBoard({
        variables: {
          updateBoardInput: {
            ...rest,
          },
          password,
          boardId,
        },
      });

      router.push(`/boards/${boardId}`);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <BoardWrite<UpdateBoardSchemaInput>
      form={form}
      onSubmit={onSubmit}
      isEdit={true}
    />
  );
}
