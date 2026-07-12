"use client";
import { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { useQuery } from "@apollo/client";
import { FetchTravelproductsDocument } from "@/commons/graphql/graphql";
import ProductsListActionBar from "../_component/search";
import Image from "next/image";
import InfiniteScroll from "react-infinite-scroll-component";
import { BookmarkBadge } from "../_component/bookmark";
import { useRouter } from "next/navigation";

export default function ProductList() {
  const [isSoldout, setIsSoldout] = useState(false);
  // const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [keyword, setKeyword] = useState("");
  const { data, refetch, fetchMore } = useQuery(FetchTravelproductsDocument, {
    variables: { isSoldout, search: keyword },
    fetchPolicy: "cache-and-network",
    nextFetchPolicy: "cache-first",
  });
  const router = useRouter();

  const hasScrollbar = () =>
    document.documentElement.scrollHeight > window.innerHeight;

  useEffect(() => {
    if (!data) return;
    if (data.fetchTravelproducts.length < 10) {
      setHasMore(false);
    }
  }, [data]);

  useEffect(() => {
    if (!data) return;
    if (!hasMore) return;

    // 스크롤이 없으면(화면이 안 차면) 다음 페이지 자동 로드
    if (!hasScrollbar()) {
      onNext();
    }
    // dataLength가 늘어날 때마다 재평가
  }, [data?.fetchTravelproducts.length, hasMore]);

  const onNext = async () => {
    if (!data) return;

    const nextPage = Math.floor(data.fetchTravelproducts.length / 10) + 1;

    const result = await fetchMore({
      variables: { page: nextPage, isSoldout, search: keyword },
      updateQuery: (prev, { fetchMoreResult }) => {
        const next = fetchMoreResult?.fetchTravelproducts ?? [];
        return {
          ...prev,
          fetchTravelproducts: [...prev.fetchTravelproducts, ...next],
        };
      },
    });

    if ((result.data?.fetchTravelproducts?.length ?? 0) < 10) {
      setHasMore(false);
    }
  };

  const onClickReserve = () => {
    setIsSoldout(false);
  };
  const onClickSoldOut = () => {
    setIsSoldout(true);
  };

  console.log(data?.fetchTravelproducts);
  return (
    <div className="flex flex-col gap-6">
      <header className="font-bold text-3xl">
        여기에서만 예약할 수 있는 숙소
      </header>
      <nav className="flex gap-4">
        <button
          onClick={onClickReserve}
          className={`${styles.reserve} ${isSoldout ? "" : styles.reserveChecked}`}
        >
          예약 가능 숙소
        </button>
        <button
          onClick={onClickSoldOut}
          className={`${styles.reserve} ${isSoldout ? styles.reserveChecked : ""}`}
        >
          예약 마감 숙소
        </button>
      </nav>
      <ProductsListActionBar refetch={refetch} setKeyword={setKeyword} />
      <div className="h-[104px] bg-black"></div>
      <InfiniteScroll
        next={onNext}
        hasMore={hasMore}
        loader={<div>loading</div>}
        dataLength={data?.fetchTravelproducts.length ?? 0}
        scrollThreshold="0px"
      >
        <div className="grid grid-cols-2 gap-8 xl:grid-cols-4 justify-center justify-items-center">
          {data?.fetchTravelproducts.map((el) => {
            const imageKey = el.images?.find(
              (v) => typeof v === "string" && v.trim() !== "",
            );
            return (
              <div
                key={el._id}
                className="w-[353px] xl:max-w-[296px] flex flex-col gap-3"
                onClick={() => router.push(`/product/${el._id}`)}
              >
                {imageKey ? (
                  <div className="relative aspect-square w-[353px] xl:max-w-[296px] overflow-hidden rounded-2xl">
                    <Image
                      src={`https://storage.googleapis.com/${imageKey}`}
                      alt="숙소 이미지"
                      fill
                      className="object-cover"
                      sizes="(min-width: 1280px) 296px, 353px"
                    />

                    {/* Bookmark UI */}
                    <div className="absolute right-3 top-3 z-10">
                      <BookmarkBadge
                        count={el.pickedCount}
                        travelproductId={el._id}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-square w-[353px] xl:max-w-[296px] bg-gray-100 rounded-2xl">
                    {/* Bookmark UI (placeholder에도 동일) */}
                    <div className="absolute right-3 top-3 z-10">
                      <BookmarkBadge
                        count={el.pickedCount}
                        travelproductId={el._id}
                      />
                    </div>
                  </div>
                )}
                <div className="flex flex-col gap-1 px-3">
                  <div>{el.name}</div>
                  <div className="text-[#5F5F5F] text-sm font-[400]">
                    {el.remarks}
                  </div>
                  <div className="flex gap-2">
                    {el.tags?.map((el, i) => (
                      <div
                        key={el + i}
                        className="text-[#2974E5] text-sm font-[400]"
                      >
                        #{el}{" "}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="h-6 flex justify-between items-center px-3">
                  <div className="flex gap-2">
                    {el.seller?.picture ? (
                      <Image
                        src={`https://storage.googleapis.com/${el.seller?.picture}`}
                        className="w-6 rounded-full"
                        width={0}
                        height={0}
                        sizes="100vw"
                        alt="아이콘"
                      />
                    ) : (
                      <Image
                        src={"/assets/profile_image.png"}
                        className="w-6 rounded-full"
                        width={0}
                        height={0}
                        alt="아이콘"
                      />
                    )}
                    <div className="font-[300] text-[#5F5F5F] text-sm ">
                      {el.seller?.name}
                    </div>
                  </div>
                  <div className="font-bold">
                    {el.price?.toLocaleString("ko-KR")} 원
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </InfiniteScroll>
    </div>
  );
}
