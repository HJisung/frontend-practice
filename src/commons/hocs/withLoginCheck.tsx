"use client";

import CongratsModal from "@/components/login/_component/modal";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useLoadStore } from "../stores/load-store";
import { useAccessTokenStore } from "../stores/access-token-store";

export const withLoginCheck =
  (Components: () => JSX.Element) =>
  <P extends object>(props: P) => {
    const [open, setOpen] = useState(false);

    const router = useRouter();
    const { accessToken } = useAccessTokenStore();
    const { isLoaded } = useLoadStore();

    useEffect(() => {
      // 로딩이 안끝났으면 리턴
      if (!isLoaded) return;
      // 로딩이 끝났는데 토큰이 있으면 리턴
      if (accessToken) return;

      //없으면 로그인 팝업 띄우기

      setOpen(true);
    }, [isLoaded]);

    const onClickButton = () => {
      setOpen(false);
      router.push("/login");
    };

    return (
      <>
        <CongratsModal
          open={open}
          onClose={() => router.push("/login")}
          title="로그인이 필요합니다"
          onClickButton={onClickButton}
        />
        <Components {...props} />
      </>
    );
  };
