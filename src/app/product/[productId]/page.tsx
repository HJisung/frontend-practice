"use client";
import {
  FetchTravelproductDocument,
  FetchUserLoggedInDocument,
} from "@/commons/graphql/graphql";
import ProductDetail from "@/components/product/detail";
import CommentsList from "@/components/product/detail/comment-list";
import CommentWrite from "@/components/product/detail/comment-write";
import { useQuery } from "@apollo/client";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export default function ProductDetailPage() {
  const params = useParams();
  const [isWriter, setIsWriter] = useState(false);
  const travelproductId = useMemo(() => {
    const v = params.productId;
    return Array.isArray(v) ? v[0] : v;
  }, [params]);
  const { data } = useQuery(FetchTravelproductDocument, {
    variables: {
      travelproductId,
    },
  });
  const { data: dataUser } = useQuery(FetchUserLoggedInDocument);
  useEffect(() => {
    if (!data && !dataUser) return;

    setIsWriter(
      dataUser?.fetchUserLoggedIn?._id ===
        data?.fetchTravelproduct?.seller?._id,
    );
  }, [data, dataUser]);
  return (
    <>
      <ProductDetail travelproductId={travelproductId} isWriter={isWriter} />;
      <CommentWrite mode={"questionCreate"} travelproductId={travelproductId} />
      <CommentsList travelproductId={travelproductId} isWriter={isWriter} />
    </>
  );
}
