import { SubmitHandler, UseFormReturn } from "react-hook-form";
import { UpdateBoardSchemaInput } from "./schema";

export type BoardWriteDefaultValues = UpdateBoardSchemaInput;

export interface IBoardWriteProps<T extends BoardWriteDefaultValues> {
  isEdit?: boolean;
  boardId?: string;
  form: UseFormReturn<T>;
  onSubmit: SubmitHandler<T>;
}
