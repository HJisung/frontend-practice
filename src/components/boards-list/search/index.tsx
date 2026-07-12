"use client";

import { CreateButton } from "@/ui/buttons";
import { SearchBar } from "@/ui/inputs";

import { useBoardsListActionBar } from "./hooks";
import { IBoardsListActionBarProps } from "./types";
import { SearchPicker } from "@/ui/date";

export default function BoardsListActionBar({
  refetch,
  setKeyword,
  setStartDate,
  setEndDate,
}: IBoardsListActionBarProps) {
  const { onChangeSearchKeyword, onClickBoardNew } = useBoardsListActionBar({
    refetch,
    setKeyword,
  });

  return (
    <div className="w-[781px] xl:w-[1280px] flex flex-col gap-6">
      <div className="h-9 font-bold text-[28px] flex  items-center">
        트립토크 게시판
      </div>
      <div className="flex justify-between gap-4 flex-col-reverse xl:flex-row">
        <div className="flex gap-4">
          <SearchPicker setStartDate={setStartDate} setEndDate={setEndDate} />
          <SearchBar
            onChange={onChangeSearchKeyword}
            placeholder="제목을 입력해주세요"
          />
        </div>
        <div className="ml-auto xl:ml-0">
          <CreateButton onClick={onClickBoardNew}>트립토크등록</CreateButton>
        </div>
      </div>
    </div>
  );
}
