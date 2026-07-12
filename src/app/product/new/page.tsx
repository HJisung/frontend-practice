"use client";

import { withLoginCheck } from "@/commons/hocs/withLoginCheck";
import CreateProductForm from "@/components/product/write/form/CreateProductForm";

export default function ProductPage() {
  return withLoginCheck(() => <CreateProductForm />)({});
}
