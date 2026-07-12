"use client";

import { SearchBar } from "@/ui/inputs";
import { useProductsListActionBar } from "./hooks";
import { IProductsListActionBarProps } from "./types";
import { CreateButton } from "@/ui/buttons";

export default function ProductsListActionBar({
  refetch,
  setKeyword,
}: IProductsListActionBarProps) {
  const { onChangeSearchKeyword, onClickProductNew } = useProductsListActionBar(
    {
      refetch,
      setKeyword,
    },
  );

  return (
    <div className="w-[781px] xl:w-[1280px] flex gap-6 justify-between">
      <SearchBar
        placeholder="상품명을 입력해주세요."
        onChange={onChangeSearchKeyword}
      />
      <CreateButton onClick={onClickProductNew}>숙박권 등록하기</CreateButton>
    </div>
  );
}
