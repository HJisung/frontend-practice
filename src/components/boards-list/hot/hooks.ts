import { useRouter } from "next/navigation";
import { MouseEvent } from "react";
export const useHotBoard = () => {
  const router = useRouter();
  const onClickBoards = (event: MouseEvent<HTMLDivElement>) => {
    router.push(`http://localhost:3000/boards/${event.currentTarget.id}`);
  };
  return {
    onClickBoards,
  };
};
