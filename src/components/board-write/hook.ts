import { Path, UseFormReturn, useWatch } from "react-hook-form";
import { BoardWriteDefaultValues } from "./types";

export const useBoardsWrite = <T extends BoardWriteDefaultValues>({
  form,
}: {
  form: UseFormReturn<T>;
}) => {
  const {
    handleSubmit,
    formState: { errors },
    control,
  } = form as UseFormReturn<T>;

  const images = useWatch({ control, name: "images" as Path<T> }) as string[];

  return {
    handleSubmit,
    errors,
    images,
  };
};
