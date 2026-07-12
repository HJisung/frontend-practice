"use client";

import {
  CaretDownOutlined,
  CaretUpOutlined,
  TagOutlined,
  UserDeleteOutlined,
  WalletOutlined,
} from "@ant-design/icons";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { FetchUserLoggedInQuery } from "@/commons/graphql/graphql";
import * as PortOne from "@portone/browser-sdk/v2";
import { v4 as uuidv4 } from "uuid";

import ChargeModal from "./chargeModal";

import { Avatar, UserProfile } from "@/ui/avatar";
import { Divider } from "@/ui/layout";
import { gql, useMutation } from "@apollo/client";

type User = FetchUserLoggedInQuery["fetchUserLoggedIn"];

interface ProfileProps {
  openProfile: boolean;
  setOpenProfile: Dispatch<SetStateAction<boolean>>;
  user?: User;
}
const CREATE_POINT_TRANSACTION_OF_LOADING = gql`
  mutation createPointtransactionOfLoading($paymentId: ID!) {
    createPointtransactionOfLoading(paymentId: $paymentId) {
      amount
    }
  }
`;
export default function HeaderProfile({
  openProfile,
  setOpenProfile,
  user,
}: ProfileProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState<number | null>(2000);
  const [createPointtransactionOfLoading] = useMutation(
    CREATE_POINT_TRANSACTION_OF_LOADING,
  );

  useEffect(() => {
    if (!openProfile) return;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!rootRef.current) return;

      // rootRef 밖을 클릭하면 닫기
      if (!rootRef.current.contains(target)) {
        setOpenProfile(false);
      }
    };

    // capture 단계에서 잡으면 내부 stopPropagation 영향 덜 받음
    document.addEventListener("click", handleClickOutside, true);

    return () => {
      document.removeEventListener("click", handleClickOutside, true);
    };
  }, [openProfile, setOpenProfile]);

  const onClickLogout = () => {
    localStorage.removeItem("accessToken");
    setOpenProfile(false);
    window.location.href = "/";
  };
  const onOpenChargeModal = () => {
    setOpenProfile(false);
    setOpen(true);
  };
  const onClickPayment = async () => {
    try {
      const rsp = await PortOne.requestPayment({
        storeId: "store-abc39db7-8ee1-4898-919e-0af603a68317",
        channelKey: "channel-key-1dc10cea-ec89-471d-aedf-f4bd68993f33",
        paymentId: uuidv4(),
        orderName: "point 충전",
        totalAmount: 1000,
        currency: "CURRENCY_KRW",
        payMethod: "EASY_PAY",
        // customer: {
        //   fullName: "철수",
        //   phoneNumber: "010-1234-5678",
        //   email: "a@a.com",
        //   address: {
        //     country: "COUNTRY_KR",
        //     addressLine1: "서울시",
        //     addressLine2: "3f",
        //   },
        //   zipcode: "12345",
        // },
      });
      //결제 성공 로직
      console.log(rsp + "실행");
      await createPointtransactionOfLoading({
        variables: {
          paymentId: rsp?.paymentId,
        },
      });
      // 백엔드에다 결제관련 데이터 넘겨주기(뮤테이션 실행하기)  = > 숙제 api에서 사용 (주의: storeId, channelKey 변경 필요)
      // createPointtransactionOfLoading(paymentId: ...)
    } catch (err) {
      alert(err);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      {/* 프로필 버튼 */}
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={openProfile}
        onClick={() => setOpenProfile((prev) => !prev)}
        className="flex items-center gap-2"
      >
        <Avatar picture={user?.picture} size={40} />
        {openProfile ? <CaretUpOutlined /> : <CaretDownOutlined />}
      </button>
      {/* 드롭다운 */}
      <div
        className={`
          absolute right-0 top-[calc(100%+8px)]
          w-[240px] flex flex-col gap-3
          bg-white border border-[#E4E4E4] rounded-lg p-6 shadow-md z-40
          origin-top transition-all duration-200 ease-out
          ${
            openProfile
              ? "scale-y-100 opacity-100 translate-y-0"
              : "scale-y-0 opacity-0 -translate-y-2 pointer-events-none"
          }
        `}
      >
        <div className="flex items-center justify-between">
          <UserProfile picture={user?.picture ?? ""} name={user?.name} />
        </div>

        <Divider />

        <div className="flex items-center gap-2 text-sm">
          <WalletOutlined />
          {user?.userPoint?.amount.toLocaleString("ko-KR") ?? 0}
        </div>

        <Divider />

        <button
          type="button"
          className="flex items-center gap-2 text-sm text-left"
          onClick={onOpenChargeModal}
        >
          <TagOutlined />
          포인트 충전
        </button>

        <button
          type="button"
          onClick={onClickLogout}
          className="flex items-center gap-2 text-sm text-left text-red-500"
        >
          <UserDeleteOutlined />
          로그아웃
        </button>
      </div>
      <ChargeModal
        open={open}
        options={[100, 500, 2000, 5000, 10000, 50000].map((v) => ({
          value: v,
        }))}
        value={amount}
        onChange={onClickPayment}
        onClose={() => {
          setOpen(false);
          setAmount(0);
        }}
        onConfirm={onClickPayment}
      />
    </div>
  );
}
