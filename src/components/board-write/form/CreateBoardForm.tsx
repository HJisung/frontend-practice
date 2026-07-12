import { useForm } from "react-hook-form";
import { createBoardSchema, createBoardSchemaInput } from "../schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@apollo/client";
import {
  CreateBoardDocument,
  FetchBoardsDocument,
} from "@/commons/graphql/graphql";
import { useRouter } from "next/navigation";
import BoardWrite from "..";

export default function CreateBoardForm() {
  const router = useRouter();
  const [createBoard] = useMutation(CreateBoardDocument);

  const form = useForm<createBoardSchemaInput>({
    resolver: zodResolver(createBoardSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: createBoardSchemaInput) => {
    try {
      const result = await createBoard({
        variables: {
          createBoardInput: {
            ...data,
          },
        },
        refetchQueries: [
          {
            query: FetchBoardsDocument,
            variables: { page: 1 },
          },
        ],
      });
      // console.log(result);
      router.push(
        `http://localhost:3000/boards/${result.data?.createBoard._id}`,
      );
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <BoardWrite<createBoardSchemaInput>
      isEdit={false}
      form={form}
      onSubmit={onSubmit}
    />
  );
}
