"use client";

import { ChangeEvent, useEffect, useMemo, useRef, useState } from "react";

type AmountOption = {
  value: number;
  label?: string;
};

interface AmountSelectProps {
  amount: number | null;
  onChange: (next: number | null) => void;
  options: AmountOption[];
  placeholder?: string;
  format?: boolean;
}

export default function AmountSelect({
  amount,
  onChange,
  options,
  placeholder = "내용입력",
  format = true,
}: AmountSelectProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [open, setOpen] = useState(false);
  const [raw, setRaw] = useState<string>("");

  const sortedOptions = useMemo(() => {
    return [...options].sort((a, b) => a.value - b.value);
  }, [options]);

  // 유틸리티 함수
  const toDigits = (s: string) => s.replace(/[^\d]/g, "");

  const formatNumber = (val: number | string | null) => {
    if (val === null || val === "") return "";
    return Number(val).toLocaleString("ko-KR");
  };

  // 실제 화면에 보여줄 값 결정
  const displayValue = useMemo(() => {
    if (raw !== "") {
      return format ? formatNumber(raw) : raw;
    }
    return amount !== null
      ? format
        ? formatNumber(amount)
        : String(amount)
      : "";
  }, [raw, amount, format]);

  // 핵심: 입력 핸들러 및 커서 제어
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const prevValue = input.value;
    const prevPos = input.selectionStart || 0;

    const nextRaw = toDigits(prevValue);
    const nextValue = format ? formatNumber(nextRaw) : nextRaw;

    // 1. 상태 업데이트
    setRaw(nextRaw);
    onChange(nextRaw === "" ? null : Number(nextRaw));

    // 2. 커서 위치 계산 (렌더링 이후 시점)
    // requestAnimationFrame은 setTimeout보다 브라우저 페인팅에 더 최적화되어 있습니다.
    requestAnimationFrame(() => {
      if (!inputRef.current) return;

      // 추가되거나 삭제된 콤마의 개수 차이를 계산
      const addedChars = nextValue.length - prevValue.length;
      const newPos = prevPos + addedChars;

      inputRef.current.setSelectionRange(newPos, newPos);
    });
  };

  const commitRaw = () => {
    if (raw !== "") {
      onChange(raw === "" ? null : Number(raw));
      setRaw("");
    }
  };

  // 외부 클릭 및 ESC 닫기
  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", onDocClick, true);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onDocClick, true);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative w-full">
      <div
        className="flex items-center rounded-2xl border border-black/30 bg-white px-5 py-3 focus-within:border-black/60 cursor-text"
        onClick={() => {
          inputRef.current?.focus();
          setOpen(true);
        }}
      >
        <input
          ref={inputRef}
          inputMode="numeric"
          placeholder={placeholder}
          className="w-full bg-transparent text-lg font-medium text-black outline-none placeholder:text-black/40"
          value={displayValue}
          onChange={handleInputChange}
          onBlur={commitRaw}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") setOpen(true);
            if (e.key === "Enter") {
              commitRaw();
              setOpen(false);
              inputRef.current?.blur();
            }
          }}
        />

        <button
          type="button"
          className="ml-3 shrink-0 rounded-lg p-2 text-black/70 hover:bg-black/5"
          onClick={(e) => {
            e.stopPropagation();
            setOpen((prev) => !prev);
          }}
        >
          <span
            className={`inline-block transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          >
            ▼
          </span>
        </button>
      </div>

      {open && sortedOptions.length > 0 && (
        <div className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-2xl border border-black/20 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.14)]">
          <div className="max-h-[300px] overflow-y-auto">
            {sortedOptions.map((opt) => {
              const isSelected = amount === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  className={`flex w-full items-center justify-between px-5 py-4 text-left text-lg hover:bg-black/5 ${
                    isSelected ? "font-bold bg-black/[0.02]" : "font-medium"
                  }`}
                  onClick={() => {
                    onChange(opt.value);
                    setRaw("");
                    setOpen(false);
                  }}
                >
                  <span>{opt.label ?? formatNumber(opt.value)}</span>
                  {isSelected && <span className="text-blue-500">✓</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
