"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function useQueryState() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setQuery = (
    patch: Record<string, string | number | null | undefined>,
    mode: "push" | "replace" = "push",
  ) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(patch).forEach(([key, value]) => {
      if (value === null || value === undefined || value === "") {
        params.delete(key);
      } else {
        params.set(key, String(value));
      }
    });

    const qs = params.toString();
    const url = qs ? `${pathname}?${qs}` : pathname;

    if (mode === "replace") router.replace(url);
    else router.push(url);
  };

  return { searchParams, setQuery };
}
