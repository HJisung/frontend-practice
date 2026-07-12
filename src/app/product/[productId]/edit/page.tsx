"use client";

import { FetchTravelproductDocument } from "@/commons/graphql/graphql";
import { withLoginCheck } from "@/commons/hocs/withLoginCheck";
import UpdateProductForm from "@/components/product/write/form/UpdateProductForm";

import { useQuery } from "@apollo/client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export default function ProductPage() {
  const params = useParams();

  const travelproductId = useMemo(() => {
    const v = params.productId;
    return Array.isArray(v) ? v[0] : v;
  }, [params]);
  const { data } = useQuery(FetchTravelproductDocument, {
    variables: {
      travelproductId,
    },
  });

  return withLoginCheck(() => <UpdateProductForm isEdit={true} data={data} />)(
    {},
  );
}
