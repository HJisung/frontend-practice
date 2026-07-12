import { CreateTravelproductDocument } from "@/commons/graphql/graphql";
import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useMutation } from "@apollo/client";
import ProductWrite from "../";
import {
  createTravelproductSchema,
  CreateTravelproductSchemaInput,
} from "../schema";

export default function CreateProductForm() {
  const router = useRouter();
  const [createTravelproduct] = useMutation(CreateTravelproductDocument);

  const form = useForm<CreateTravelproductSchemaInput>({
    resolver: zodResolver(createTravelproductSchema),
    mode: "onChange",
  });

  const onClickSubmit = async (data: CreateTravelproductSchemaInput) => {
    console.log(data);
    const result = await createTravelproduct({
      variables: {
        createTravelproductInput: {
          ...data,
        },
      },
    });
    router.push(`/product/${result.data?.createTravelproduct._id}`);
  };
  return (
    <ProductWrite<CreateTravelproductSchemaInput>
      isEdit={false}
      form={form}
      onSubmit={onClickSubmit}
    />
  );
}
