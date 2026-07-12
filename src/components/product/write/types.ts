import { Maybe } from "@/commons/graphql/graphql";
import { UseFormReturn } from "react-hook-form";

/**
 * 태그/이미지/주소를 다루려면 T는 최소한 아래 필드를 가진 타입이어야 안전합니다.
 * (Create/Update 입력 타입 둘 다 이 shape를 만족한다고 가정)
 */
export type ProductWriteMinimum = {
  name?: Maybe<string>;
  remarks?: Maybe<string>;
  contents?: Maybe<string>;
  price?: Maybe<number>; // 또는 string을 쓰면 Maybe<string | number>

  tags?: Maybe<Array<Maybe<string>>>;
  images?: Maybe<Array<Maybe<string>>>;

  travelproductAddress?: Maybe<{
    zipcode?: Maybe<string>;
    address?: Maybe<string>;
    addressDetail?: Maybe<string>;
    lat?: Maybe<number>;
    lng?: Maybe<number>;
  }>;
};

export type ProductWriteProps<T extends ProductWriteMinimum> = {
  isEdit: boolean;
  form: UseFormReturn<T>;
  onSubmit: (data: T) => Promise<void> | void;
  /**
   * 선택: 이미지 업로드 함수(파일 -> GCS key/URL)
   * - 있으면: 업로드 후 받은 string을 images에 넣음
   * - 없으면: blob URL로 프리뷰만 처리(새로고침 시 사라짐)
   */
  onUploadImage?: (file: File) => Promise<string>;
};
