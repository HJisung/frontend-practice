import { useRouter } from "next/navigation";
import _ from "lodash";
import { ChangeEvent } from "react";
import { IUseBoardsListActionBarProps } from "./types";
export const useBoardsListActionBar = ({
  refetch,
  setKeyword,
}: IUseBoardsListActionBarProps) => {
  const router = useRouter();
  const getDebounce = _.debounce((search) => {
    refetch({ search, page: 1 });
    setKeyword(search);
  }, 500);

  const onChangeSearchKeyword = (e: ChangeEvent<HTMLInputElement>) => {
    getDebounce(e.currentTarget.value);
    // setSearch(e.currentTarget.value);
  };
  const onClickBoardNew = () => {
    router.push(`http://localhost:3000/boards/new`);
  };
  return { onChangeSearchKeyword, onClickBoardNew };
};
