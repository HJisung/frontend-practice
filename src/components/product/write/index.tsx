"use client";

import { FormProvider, Path } from "react-hook-form";

import { useProductWrite } from "./hook";

import { ProductWriteMinimum, ProductWriteProps } from "./types";
import { ErrorComment } from "@/ui/feedback";
import {
  FormInputLbErrReq,
  FormTextAreaLbErr,
  InputPrice,
  InputTags,
} from "@/ui/inputs";
import { Divider } from "@/ui/layout";
import { CreateTravelproductSchemaInput } from "./schema";

import { ImagePrintUI } from "./_comonent/addImage";
import { CoordinateInput, DetailMap, Zipcode } from "../_component/address";

export default function ProductWrite<T extends ProductWriteMinimum>({
  isEdit,
  form,
  onSubmit,
}: ProductWriteProps<T>) {
  const { handleSubmit, errors, tags, images, watch, geocodeAddress } =
    useProductWrite<T>({
      form,
    });

  const lat = watch("travelproductAddress.lat" as Path<T>);
  const lng = watch("travelproductAddress.lng" as Path<T>);
  return (
    <div
      className="
        w-full
        max-w-[781px]
        desktop:max-w-[1280px]
        flex flex-col gap-10
        mt-10
      "
    >
      <div className="font-bold text-xl">
        {isEdit ? "숙박권 수정하기" : "숙박권 판매하기"}
      </div>
      <FormProvider {...form}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="
        w-full
        max-w-[781px]
        desktop:max-w-[1280px]
        flex flex-col gap-10
        mt-10
        "
        >
          {/* 상품명 */}
          <FormInputLbErrReq<CreateTravelproductSchemaInput>
            type="text"
            label="상품명"
            keyname="name"
            placeholder="상품명을 입력해주세요."
            errorMessage={String((errors as any)?.name?.message ?? "")}
          />

          <Divider />

          {/* 한줄 요약 */}
          <FormInputLbErrReq<CreateTravelproductSchemaInput>
            type="text"
            label="한줄 요약"
            keyname="remarks"
            placeholder="상품명을 입력해주세요."
            errorMessage={String((errors as any)?.remarks?.message ?? "")}
          />

          <Divider />
          {/* 상품 설명 */}
          <FormTextAreaLbErr
            label="상품 설명"
            keyname="contents"
            placeholder="상품 설명을 입력해주세요."
            errorMessage={String((errors as any)?.contents?.message ?? "")}
          />
          {/* <FormTextAreaLbErr<CreateTravelproductSchemaInput>
            label="상품 설명"
            keyname="contents"
            placeholder="상품 설명을 입력해주세요."
            errorMessage={String((errors as any)?.contents?.message ?? "")}
          /> */}

          <Divider />

          {/* 판매 가격 */}
          <InputPrice<CreateTravelproductSchemaInput>
            type="text"
            keyname="price"
            placeholder="판매 가격을 입력해주세요."
            errorMessage={String((errors as any)?.price?.message ?? "")}
          />

          <Divider />

          {/* 태그 입력 */}
          <InputTags<CreateTravelproductSchemaInput>
            keyname="tags"
            tags={tags}
          />

          <Divider />

          {/* 주소 */}
          <div className="flex gap-10">
            <div className="w-[396px] flex flex-col gap-10">
              <div className="flex flex-col gap-2">
                <Zipcode
                  keyname="travelproductAddress"
                  geocodeAddress={geocodeAddress}
                />
                <ErrorComment size={12}>
                  {/* 속성이 하나라도 없으면 undefined를 반환하므로 에러가 발생하지 않습니다. */}
                  {(errors as any)?.travelproductAddress?.zipcode?.message
                    ? "주소를 입력해주세요"
                    : ""}
                </ErrorComment>
              </div>
              <CoordinateInput
                lat={lat == null ? undefined : Number(lat)}
                lng={lng == null ? undefined : Number(lng)}
              />
            </div>
            <div className="flex-1 flex flex-col gap-4">
              <div>상세 위치</div>
              <DetailMap
                lat={lat == null ? undefined : Number(lat)}
                lng={lng == null ? undefined : Number(lng)}
              />{" "}
            </div>
          </div>

          <Divider />

          {/* 사진 첨부 */}
          <ImagePrintUI images={images} keyname="images" />
          {/* buttons */}
          <div className="flex justify-end gap-4">
            <button
              type="button"
              className="px-4 py-3 border border-black rounded-lg font-bold"
              onClick={() => history.back()}
            >
              취소
            </button>

            <button className="px-4 py-3 bg-black text-white rounded-lg font-bold">
              {isEdit ? "수정하기" : "등록하기"}
            </button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
}
