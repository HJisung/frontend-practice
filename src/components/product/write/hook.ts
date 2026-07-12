/* =========================
    초기 상태
========================= */

import { Control, UseFormReturn, useWatch } from "react-hook-form";
import { ProductWriteMinimum } from "./types";
import { useKakaoLoader } from "react-kakao-maps-sdk";

export const useProductWrite = <T extends ProductWriteMinimum>({
  form,
}: {
  form: UseFormReturn<T>;
}) => {
  const {
    watch,
    handleSubmit,
    formState: { errors },
    // control,
  } = form as UseFormReturn<T>;

  const control = form.control as unknown as Control<ProductWriteMinimum>;

  // RHF 값 구독 (tags/images/address는 watch로 읽고 setValue로 업데이트)
  const tags = useWatch({ control, name: "tags" }) as string[] | undefined;

  const images = useWatch({ control, name: "images" }) as string[];

  useKakaoLoader({
    appkey: "37ebe0c2165fb93dbc59594e96185a29",
    libraries: ["services"], // ✅ 주소 → 좌표 변환용
  });

  const geocodeAddress = (address: string) =>
    new Promise<{ lat: number; lng: number }>((resolve, reject) => {
      const geocoder = new window.kakao.maps.services.Geocoder();
      // console.log(address);
      // console.log(geocoder);
      geocoder.addressSearch(address, (result: any, status: any) => {
        if (status === window.kakao.maps.services.Status.OK && result?.[0]) {
          resolve({
            lat: Number(result[0].y), // y가 위도(lat)
            lng: Number(result[0].x), // x가 경도(lng)
          });
        } else {
          reject(new Error("Geocoding failed"));
        }
      });
    });

  return {
    geocodeAddress,
    handleSubmit,
    errors,
    tags,
    images,
    watch,
  };
};
