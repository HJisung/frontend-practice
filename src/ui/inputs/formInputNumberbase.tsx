import { HTMLInputTypeAttribute } from "react";
import { FieldValues, Path, useFormContext } from "react-hook-form";
import { RequiredLabel } from "../label";
import { ErrorComment } from "../feedback";
interface ITextAreaBaseProps<T> {
  className?: string;
  keyname: Path<T>;
  type: HTMLInputTypeAttribute;
  placeholder?: string;
  label?: string;
  errorMessage?: string;
  fontSize?: number;
}

// 1.뼈대 만들기
export const InputNumberBase = <T extends FieldValues>(
  props: ITextAreaBaseProps<T>,
) => {
  const { register } = useFormContext<T>();
  return (
    <input
      type={props.type || "text"}
      placeholder={props.placeholder}
      className={props.className}
      {...register("price" as Path<T>, {
        onChange: (e) => {
          e.target.value = e.target.value.replace(/[^0-9]/g, "");
        },
      })}
    />
  );
};
export const InputPrice = <T extends FieldValues>(
  props: ITextAreaBaseProps<T>,
) => {
  return (
    <div className="flex flex-col gap-2 ">
      <RequiredLabel>판매 가격</RequiredLabel>
      <InputNumberBase
        className="w-full h-12 border border-[#d4d3d3] rounded-lg px-4 py-3 resize-none"
        {...props}
      />
      <ErrorComment size={12}>{props.errorMessage}</ErrorComment>
    </div>
  );
};
