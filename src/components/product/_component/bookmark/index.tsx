import { ToggleTravelproductPickDocument } from "@/commons/graphql/graphql";
import { HeartOutlined } from "@ant-design/icons";
import { useMutation } from "@apollo/client";
import { MouseEvent } from "react";

export function BookmarkBadge({
  count,
  travelproductId,
}: {
  count?: number | null;
  travelproductId: string;
}) {
  const [toggleTravelproductPick] = useMutation(
    ToggleTravelproductPickDocument,
  );
  const onClickPick = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    toggleTravelproductPick({
      variables: { travelproductId: travelproductId },
      update(cache, { data }) {
        cache.modify({
          id: cache.identify({
            __typename: "Travelproduct",
            _id: travelproductId,
          }),
          fields: {
            pickedCount() {
              return data?.toggleTravelproductPick;
            },
          },
        });
      },
    });
  };
  return (
    <div
      className="
        h-8
        inline-flex items-center gap-2
        rounded-xl px-2 py-1
        bg-black/45 text-white
        backdrop-blur-md
        select-none
      "
      onClick={onClickPick}
    >
      <HeartOutlined className="text-[18px]" />
      <span className="text-sm font-medium leading-none">
        {/* 숫자 자리 (나중에 연결) */}
        {count}
      </span>
    </div>
  );
}
