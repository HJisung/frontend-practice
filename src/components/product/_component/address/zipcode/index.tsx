import { FormInput } from "@/ui/inputs";
import { Modal } from "antd";
import { useState } from "react";
import DaumPostcodeEmbed from "react-daum-postcode";
import styles from "./styles.module.css";
import { FieldValues, Path, useFormContext, useWatch } from "react-hook-form";

export const Zipcode = <T extends FieldValues>({
  keyname,
  geocodeAddress,
}: {
  keyname: string;
  geocodeAddress: (address: string) => Promise<{ lat: number; lng: number }>;
}) => {
  const { control, setValue } = useFormContext<T>();

  // 주소 모달
  const [isModalOpen, setIsModalOpen] = useState(false);

  const address = useWatch({
    control,
    name: keyname as Path<T>,
  });

  const openAddressModal = (e?: React.MouseEvent) => {
    e?.preventDefault();
    setIsModalOpen(true);
  };

  const closeAddressModal = () => {
    setIsModalOpen(false);
  };

  const onCompleteAddress = async (data: any) => {
    // daum data 구조에 따라 zonecode/address 사용
    const zipcode = data?.zonecode ?? "";
    const addr = data?.address ?? "";

    setValue(`${keyname}.zipcode` as Path<T>, zipcode as any, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue(`${keyname}.address` as Path<T>, addr as any, {
      shouldDirty: true,
      shouldValidate: true,
    });

    const { lat, lng } = await geocodeAddress(addr);
    setValue(`${keyname}.lat` as Path<T>, lat as any);
    setValue(`${keyname}.lng` as Path<T>, lng as any);

    // 상세주소는 사용자가 입력
    closeAddressModal();
  };
  return (
    <>
      {isModalOpen && (
        <Modal
          title=""
          open={isModalOpen}
          onOk={closeAddressModal}
          onCancel={closeAddressModal}
          footer={null}
        >
          <DaumPostcodeEmbed onComplete={onCompleteAddress} />
        </Modal>
      )}

      <div className="flex flex-col gap-2">
        <div>주소</div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="01234"
            className={`${styles.productWriteInput} !w-20`}
            disabled
            value={address?.zipcode ?? ""}
            readOnly
          />
          <button
            type="button"
            className="h-12 px-4 py-3 border border-black rounded-lg"
            onClick={openAddressModal}
          >
            우편번호 검색
          </button>
        </div>

        <input
          type="text"
          placeholder="기본 주소"
          className={styles.productWriteInput}
          disabled
          value={address?.address ?? ""}
          readOnly
        />
        <FormInput
          type="text"
          keyname={`${keyname}.addressDetail`}
          placeholder="상세 주소를 입력해 주세요"
        />
      </div>
    </>
  );
};
