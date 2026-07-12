import { checkValidationFile } from "@/commons/libraries/vaildation--board-file";
import { UPLOAD_FILE } from "@/components/board-write/queries";
import { CloseOutlined } from "@ant-design/icons";
import { useMutation } from "@apollo/client";
import Image from "next/image";
import { ChangeEvent, useMemo, useRef } from "react";
import {
  FieldValues,
  Path,
  useFormContext,
  UseFormSetValue,
} from "react-hook-form";

export const AddImage = <T extends FieldValues>({
  keyname,
  safeImages,
  setValue,
}: {
  keyname: Path<T>;
  safeImages: string[];
  setValue: UseFormSetValue<T>;
}) => {
  const fileRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [uploadFile] = useMutation(UPLOAD_FILE);

  const onClickImageSlot = (index: number) => {
    // 선택창이 뜨기 전에 value를 빈 문자열로 초기화합니다.
    if (fileRefs.current[index]) {
      fileRefs.current[index]!.value = "";
    }
    fileRefs.current[index]?.click();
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

    const nextImages = [...safeImages, newUrl];
    setValue(keyname as Path<T>, nextImages as any, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  return (
    <div className="relative w-[120px] aspect-square">
      <input
        type="file"
        accept="image/*"
        ref={(el) => {
          fileRefs.current[safeImages.length] = el;
        }}
        style={{ display: "none" }}
        onChange={onChangeImages}
      />
      <Image
        src="/assets/add_image.png"
        alt="사진 추가"
        className="w-[160px] object-contain"
        width={0}
        height={0}
        sizes="100vw"
        onClick={() => onClickImageSlot(safeImages.length)}
      />
    </div>
  );
};

export const ImagePrintUI = <T extends FieldValues>({
  images,
  keyname,
}: {
  images: string[];
  keyname: Path<T>;
}) => {
  const safeImages = useMemo(() => images ?? [], [images]);

  const { setValue } = useFormContext<T>();

  const onDeleteImage = (index: number) => {
    const nextImages = safeImages.filter((_, i) => i !== index);
    setValue(keyname as Path<T>, nextImages as any, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };
  const normalizeImageSrc = (img: string) => {
    // 이미 GCS key면 gcs url로 보여주고,
    // blob/data/http로 시작하면 그대로 사용
    if (!img) return "";
    if (
      img.startsWith("blob:") ||
      img.startsWith("data:") ||
      img.startsWith("http")
    )
      return img;
    return `https://storage.googleapis.com/${img}`;
  };
  return (
    <div className="flex flex-col gap-2">
      <div>사진 첨부</div>

      <div className="flex gap-3 flex-wrap items-center">
        {safeImages.map((img, idx) => (
          <div
            key={`${img}-${idx}`}
            className="relative w-[120px] aspect-square group flex items-center"
          >
            <Image
              src={normalizeImageSrc(img)}
              alt="이미지"
              className="w-[160px] object-contain"
              width={0}
              height={0}
              sizes="100vw"
            />
            <button
              type="button"
              className=" hidden group-hover:block absolute top-1 right-1 bg-black/60 text-white w-[22px] h-[22px] rounded-full text-[14px] text-center leading-[22px]"
              onClick={() => onDeleteImage(idx)}
            >
              <CloseOutlined />
            </button>
          </div>
        ))}

        {/* ➕ 추가 슬롯 */}
        <AddImage
          keyname={keyname}
          safeImages={safeImages}
          setValue={setValue}
        />
      </div>
    </div>
  );
};
