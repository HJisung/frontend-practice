"use client";

import {
  FetchTravelproductQuery,
  UpdateTravelproductDocument,
  UpdateTravelproductInput,
} from "@/commons/graphql/graphql";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  updateTravelproductSchema,
  UpdateTravelproductSchemaInput,
} from "../schema";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";
import ProductWrite from "../index";
import { useEffect } from "react";

// dirtyFields 구조를 보고 values에서 변경된 것만 뽑아내는 유틸
export function pickDirty<T>(values: T, dirty: any): Partial<T> {
  if (!dirty) return {};

  // dirty가 true면 해당 값 전체가 변경된 것
  if (dirty === true) return values as any;

  // 배열은: 일부만 바뀌었더라도 서버에선 보통 전체 배열을 보내는 게 안전
  if (Array.isArray(values)) {
    // dirty가 배열/객체 형태로 오는데, 무엇이든 하나라도 true면 전체를 보냄
    const hasAnyDirty =
      dirty === true ||
      (Array.isArray(dirty) && dirty.some(Boolean)) ||
      (typeof dirty === "object" && Object.values(dirty).some(Boolean));

    return (hasAnyDirty ? values : undefined) as any;
  }

  // 객체 재귀 처리
  if (
    typeof values === "object" &&
    values !== null &&
    typeof dirty === "object"
  ) {
    const result: any = {};

    for (const key of Object.keys(dirty)) {
      const childDirty = dirty[key];
      const childValue = (values as any)[key];

      const picked = pickDirty(childValue, childDirty);

      // picked가 undefined/빈객체이면 제외
      if (picked === undefined) continue;
      if (
        typeof picked === "object" &&
        !Array.isArray(picked) &&
        picked !== null
      ) {
        if (Object.keys(picked).length === 0) continue;
      }

      result[key] = picked;
    }

    return result;
  }

  return {};
}

export default function UpdateProductForm({
  isEdit,
  data,
}: {
  isEdit: boolean;
  data: FetchTravelproductQuery | undefined;
}) {
  const router = useRouter();
  const [updateTravelproduct] = useMutation(UpdateTravelproductDocument);
  console.log(data);

  const form = useForm<UpdateTravelproductSchemaInput>({
    resolver: zodResolver(updateTravelproductSchema),
    mode: "onChange",
    defaultValues: {
      name: data?.fetchTravelproduct.name ?? "",
      remarks: data?.fetchTravelproduct.remarks ?? "",
      contents: data?.fetchTravelproduct.contents ?? "",
      price: data?.fetchTravelproduct.price ?? 0,
      tags: data?.fetchTravelproduct.tags ?? [],
      travelproductAddress: {
        zipcode: data?.fetchTravelproduct?.travelproductAddress?.zipcode ?? "",
        address: data?.fetchTravelproduct?.travelproductAddress?.address ?? "",
        addressDetail:
          data?.fetchTravelproduct?.travelproductAddress?.addressDetail ?? "",
      },
      images: data?.fetchTravelproduct.images ?? [],
    },
  });

  const { reset } = form;

  useEffect(() => {
    if (!data?.fetchTravelproduct) return;

    reset({
      name: data.fetchTravelproduct.name ?? "",
      remarks: data.fetchTravelproduct.remarks ?? "",
      contents: data.fetchTravelproduct.contents ?? "",
      price: data.fetchTravelproduct.price ?? 0,
      tags: data.fetchTravelproduct.tags ?? [],
      travelproductAddress: {
        zipcode: data.fetchTravelproduct.travelproductAddress?.zipcode ?? "",
        address: data.fetchTravelproduct.travelproductAddress?.address ?? "",
        addressDetail:
          data.fetchTravelproduct.travelproductAddress?.addressDetail ?? "",
      },
      images: data.fetchTravelproduct.images ?? [],
    });
  }, [data, reset]);

  const onClickSubmit = async (formData: UpdateTravelproductInput) => {
    console.log(formData);
    if (!isEdit) return;

    const travelproductId = data?.fetchTravelproduct._id ?? "";
    if (!travelproductId) {
      alert("상품 ID를 찾을 수 없습니다.");
      return;
    }

    // RHF가 추적한 "변경된 필드" 정보
    const dirty = form.formState.dirtyFields;

    // dirty 필드만 추출한 update input 변겹값만 뽑음
    const updateInput = pickDirty(formData, dirty) as UpdateTravelproductInput;

    // 변경된 게 하나도 없으면 막기
    if (!updateInput || Object.keys(updateInput).length === 0) {
      alert("변경된 내용이 없습니다.");
      return;
    }

    const result = await updateTravelproduct({
      variables: {
        travelproductId,
        updateTravelproductInput: updateInput,
      },
    });

    router.push(`/product/${result.data?.updateTravelproduct._id}`);
  };

  return (
    <ProductWrite<UpdateTravelproductSchemaInput>
      isEdit={true}
      form={form}
      onSubmit={onClickSubmit}
    />
  );
}
