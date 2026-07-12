import { useRouter } from "next/navigation";
import _ from "lodash";
import { ChangeEvent } from "react";
import { IUseProductsListActionBarProps } from "./types";
export const useProductsListActionBar = ({
  refetch,
  setKeyword,
}: IUseProductsListActionBarProps) => {
  const router = useRouter();
  const getDebounce = _.debounce((search) => {
    refetch({ search, page: 1 });
    setKeyword(search);
  }, 500);

  const onChangeSearchKeyword = (e: ChangeEvent<HTMLInputElement>) => {
    getDebounce(e.currentTarget.value);
    // setSearch(e.currentTarget.value);
  };
  const onClickProductNew = () => {
    router.push(`http://localhost:3000/product/new`);
  };
  return { onChangeSearchKeyword, onClickProductNew };
};
