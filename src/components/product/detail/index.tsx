import { gql, useMutation, useQuery } from "@apollo/client";
import {
  FetchTravelproductDocument,
  FetchTravelproductsDocument,
} from "@/commons/graphql/graphql";
import Image from "next/image";
import { LinkOutlined } from "@ant-design/icons";
import { BookmarkBadge } from "../_component/bookmark";
import { useEffect, useState } from "react";
import { Tooltip } from "antd";
import { useRouter } from "next/navigation";
import { Avatar } from "@/ui/avatar";
import Dompurify from "dompurify";

import { useKakaoLoader } from "react-kakao-maps-sdk";
import { DetailMap } from "../_component/address";

const DELETE_TRAVEL_PRODUCT = gql`
  mutation deleteTravelproduct($travelproductId: ID!) {
    deleteTravelproduct(travelproductId: $travelproductId)
  }
`;
export default function ProductDetail({
  travelproductId,
  isWriter,
}: {
  travelproductId: string;
  isWriter: boolean;
}) {
  const router = useRouter();
  const [imageKeys, setImageKeys] = useState<string[]>([]);
  const [imageKey, setImageKey] = useState<string>("");
  const [deleteTravelproduct] = useMutation(DELETE_TRAVEL_PRODUCT);
  const { data } = useQuery(FetchTravelproductDocument, {
    variables: {
      travelproductId,
    },
  });
  useKakaoLoader({
    appkey: "37ebe0c2165fb93dbc59594e96185a29",
    // libraries: ["services"], // ✅ 주소 → 좌표 변환용
  });
  useEffect(() => {
    if (!data?.fetchTravelproduct?.images) {
      setImageKeys([]);
      return;
    }

    const filteredImageKeys = data.fetchTravelproduct.images.filter(
      (v): v is string => typeof v === "string" && v.trim() !== "",
    );
    // console.log(filteredImageKeys);
    setImageKeys(filteredImageKeys);
    setImageKey(filteredImageKeys[0] ?? "");
    console.log(data);
  }, [data]);
  const onClickDelete = () => {
    deleteTravelproduct({
      variables: {
        travelproductId,
      },
      refetchQueries: [{ query: FetchTravelproductsDocument }],
    });
    router.push("/product");
  };
  // console.log(travelproductId);
  // const test = () => {
  //   console.log(data);
  // };
  return (
    <div className="flex flex-col w-[781px] gap-10 px-50 mt-10 xl:w-[1280px] xl:px-0">
      <header className="flex flex-col gap-6">
        {/* 제목 */}
        <section className="flex flex-col gap-2">
          <div className="h-9 flex justify-between items-center">
            <div className="font-bold text-3xl">
              {data?.fetchTravelproduct?.name}
            </div>
            <div className="h-6 flex gap-4 relative items-center">
              {isWriter && (
                <Image
                  src={"/assets/delete.png"}
                  alt="주소"
                  width={0}
                  height={0}
                  className="w-6 aspect-square object-cover"
                  sizes="24px"
                  onClick={onClickDelete}
                />
              )}
              <LinkOutlined />
              <Tooltip
                title={data?.fetchTravelproduct.travelproductAddress?.address}
              >
                <Image
                  src={"/assets/location.png"}
                  alt="주소"
                  width={0}
                  height={0}
                  sizes="24px"
                  className="w-6 aspect-square object-cover"
                />
              </Tooltip>
              <BookmarkBadge
                count={data?.fetchTravelproduct.pickedCount}
                travelproductId={travelproductId}
              />
            </div>
          </div>
          <div className="text-[#777777]">
            {data?.fetchTravelproduct.remarks}
          </div>
          <div className="flex gap-2">
            {data?.fetchTravelproduct.tags?.map((el, i) => (
              <div key={el + i} className="text-[#2974E5] text-sm font-[400]">
                #{el}{" "}
              </div>
            ))}
          </div>
        </section>
        {/* 이미지,판매자, 판매가격 */}
        <section className="flex gap-6 items-start">
          <div>
            {imageKey ? (
              <div className="relative w-[400px] aspect-[4/3] xl:w-[640px] overflow-hidden rounded-lg">
                <Image
                  src={`https://storage.googleapis.com/${imageKey}`}
                  alt="숙소 이미지"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1280px) 640px, 400px"
                />
              </div>
            ) : (
              <div className="w-[400px] aspect-[4/3] xl:w-[640px] bg-gray-100 rounded-lg"></div>
            )}
          </div>
          <div className="flex flex-col gap-3">
            {imageKeys.length > 0 ? (
              imageKeys.map((el) => (
                <div
                  key={el}
                  className={`relative w-[56px] aspect-[4/3] xl:w-[180px] overflow-hidden rounded-lg ${el !== imageKey ? "opacity-50 hover:opacity-100" : ""}`}
                  onClick={() => setImageKey(el)}
                >
                  <Image
                    src={`https://storage.googleapis.com/${el}`}
                    alt="숙소 이미지"
                    fill
                    className="object-cover"
                    sizes="(min-width: 1280px) 180px, 56px"
                  />
                </div>
              ))
            ) : (
              <div className="w-[56px] aspect-[4/3] xl:w-[180px] bg-gray-100 rounded-lg"></div>
            )}
          </div>
          <div className="flex flex-1 flex-col gap-6">
            {/* 가격표 */}
            <div className="w-full p-6 flex flex-col gap-3 border border-[#E4E4E4] rounded-lg">
              <div className="font-bold text-2xl">
                {data?.fetchTravelproduct?.price?.toLocaleString("ko-KR")} 원
              </div>
              <ul className="flex flex-col gap-2">
                <li className="text-[#5F5F5F] text-sm font-[400] flex gap-2">
                  <span>•</span>
                  숙박권은 트립트립에서 포인트 충전 후 구매하실 수 있습니다
                </li>
                <li className="text-[#5F5F5F] text-sm font-[400] flex gap-2">
                  <span>•</span>
                  상세 설명에 숙박권 사용기한을 꼭 확인해 주세요.
                </li>
              </ul>
              <button className="px-4 py-3 bg-[#2974E5] text-white rounded-lg font-bold ">
                구매하기
              </button>
            </div>
            {/* 판매자 */}
            <div className="flex flex-col p-6 rounded-lg bg-[#F2F2F2] gap-2">
              <div className="font-bold text-xl">판매자</div>
              <div className="flex gap-2 items-center">
                <Avatar picture={data?.fetchTravelproduct.seller?.picture} />
                <div>{data?.fetchTravelproduct.seller?.name}</div>
              </div>
            </div>
          </div>
        </section>
      </header>
      <main className="w-full max-w-[844px] flex flex-col gap-10">
        <div className="border border-[#D4D3D3]"></div>
        <section className="flex flex-col gap-4">
          <div className="font-bold text-xl">상세 설명</div>
          <div className="font-[400]">
            {typeof window !== "undefined" ? (
              <div
                dangerouslySetInnerHTML={{
                  __html: Dompurify.sanitize(
                    data?.fetchTravelproduct?.contents ?? "",
                  ),
                }}
              ></div>
            ) : (
              <div></div>
            )}
          </div>
        </section>
        <div className="border border-[#D4D3D3]"></div>
        <section className="flex flex-col gap-4">
          <div className="font-bold text-xl">상세 위치</div>
          <div className="w-full h-[280px]">
            <DetailMap
              lat={data?.fetchTravelproduct.travelproductAddress?.lat ?? ""}
              lng={data?.fetchTravelproduct.travelproductAddress?.lng ?? ""}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
