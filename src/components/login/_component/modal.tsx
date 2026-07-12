"use client";

import Image from "next/image";
import { useEffect } from "react";

type CongratsModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  onClickButton?: () => void;
};

export default function CongratsModal({
  open,
  onClose,
  title = "회원가입 축하 드려요!",
  onClickButton,
}: CongratsModalProps) {
  // ESC로 닫기
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* dim */}
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
      />

      {/* modal */}
      <div className="relative z-10 h-full w-full flex items-center justify-center px-4">
        <div className="w-full max-w-[520px] rounded-2xl bg-white shadow-[0_20px_80px_rgba(0,0,0,0.25)]">
          <div className="px-10 py-8 flex flex-col items-center gap-6">
            <p className="text-sm font-[600] text-[#333333]">{title}</p>

            {/* 로고/이미지 영역: 너가 Image로 교체하면 됨 */}
            <div className="flex flex-col items-center leading-none select-none">
              <Image
                src="/assets/logo.png"
                alt="로고"
                width={78}
                height={44}
                sizes="100vw"
              />
            </div>

            <button
              type="button"
              onClick={onClickButton ?? onClose}
              className="h-[44px] px-8 rounded-lg bg-[#2974E5] text-white text-sm font-[600]"
            >
              로그인 하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
