"use client";

import { useEffect, useId, useRef } from "react";
import AmountSelect from "./AmountSelect";

type AmountOption = {
  value: number;
  label?: string;
};

interface ChargeModalProps {
  open: boolean;
  title?: string;
  options: AmountOption[];

  // 선택된 금액(숫자)
  value: number | null;
  onChange: (nextValue: number) => void;

  onClose: () => void;
  onConfirm: () => void | Promise<void>;

  confirmText?: string;
  cancelText?: string;
  loading?: boolean;
  disabled?: boolean;
}

export default function ChargeModal({
  open,
  title = "충전하실 금액을 선택해 주세요",
  value,
  onChange,
  onClose,
  onConfirm,
  confirmText = "충전하기",
  cancelText = "취소",
  loading = false,
  disabled = false,
}: ChargeModalProps) {
  const dialogId = useId();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const lastActiveRef = useRef<HTMLElement | null>(null);

  // 스크롤 잠금 + 포커스 복원
  useEffect(() => {
    if (!open) return;

    lastActiveRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    setTimeout(() => {
      panelRef.current?.focus();
    }, 0);

    return () => {
      document.body.style.overflow = prevOverflow;
      lastActiveRef.current?.focus?.();
    };
  }, [open]);

  // ESC 닫기
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isConfirmDisabled = disabled || loading || value == null;

  return (
    <div
      className="fixed inset-0 z-[1000]"
      aria-labelledby={`${dialogId}-title`}
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close modal"
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div
          ref={panelRef}
          tabIndex={-1}
          className="
            relative w-full max-w-[480px]
            rounded-[36px] bg-white
            shadow-[0_12px_50px_rgba(0,0,0,0.18)]
            outline-none
          "
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close (X) */}
          <button
            type="button"
            onClick={onClose}
            className="
              absolute left-6 top-6
              rounded-full p-2
              text-black/60 hover:text-black
              hover:bg-black/5
            "
            aria-label="Close"
          >
            ✕
          </button>

          <div className="px-10 pb-10 pt-14">
            {/* Icon */}
            <div className="flex justify-center">
              <div className="relative">
                <WalletIcon className="h-16 w-16" />
                <span className="absolute -left-5 top-2 text-black/70">×</span>
                <span className="absolute -right-5 top-3 text-black/70">×</span>
                <span className="absolute -left-7 top-8 text-black/70">•</span>
                <span className="absolute -right-7 top-9 text-black/70">•</span>
                <span className="absolute -left-2 -bottom-2 text-black/70">
                  +
                </span>
              </div>
            </div>

            {/* Title */}
            <h2
              id={`${dialogId}-title`}
              className="mt-6 text-center text-2xl font-semibold text-black"
            >
              {title}
            </h2>

            {/* Select */}
            <div className="mt-7">
              <AmountSelect
                amount={value}
                onChange={(n) => onChange(n ?? 0)} // 기존 onChange가 number만 받는다면 이렇게
                options={[100, 500, 2000, 5000, 10000, 50000].map((v) => ({
                  value: v,
                }))}
                placeholder="충전하실금액을 입력해주세요"
                format
              />
            </div>

            {/* Buttons */}
            <div className="mt-10 flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={onClose}
                className="
                  h-14 w-[220px]
                  rounded-2xl border border-black/60
                  bg-white text-lg font-semibold text-black
                  hover:bg-black/5
                "
              >
                {cancelText}
              </button>

              <button
                type="button"
                onClick={onConfirm}
                disabled={isConfirmDisabled}
                className="
                  h-14 w-[260px]
                  rounded-2xl bg-[#2B73E0]
                  text-lg font-semibold text-white
                  hover:brightness-95
                  disabled:cursor-not-allowed disabled:opacity-60
                "
              >
                {loading ? "처리 중..." : confirmText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WalletIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="10"
        y="14"
        width="44"
        height="36"
        rx="8"
        stroke="#2B73E0"
        strokeWidth="4"
      />
      <path
        d="M18 22h30c3.3 0 6 2.7 6 6v8c0 3.3-2.7 6-6 6H18"
        stroke="#2B73E0"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="42" cy="32" r="4" fill="#2B73E0" />
    </svg>
  );
}
