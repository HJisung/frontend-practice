import { FieldValues, Path, useFormContext } from "react-hook-form";
import { RequiredLabel } from "../label";
import { ErrorComment } from "../feedback";
import "react-quill/dist/quill.snow.css";
import { Controller } from "react-hook-form";
import dynamic from "next/dynamic"; // 1. dynamic 임포트

// 2. ReactQuill을 dynamic으로 선언 (ssr 옵션을 false로 주는 것이 핵심!)
const ReactQuill = dynamic(() => import("react-quill"), {
  ssr: false,
  loading: () => <div className="h-[480px] bg-gray-100 animate-pulse" />, // 로딩 중 보여줄 디자인
});

interface ITextAreaBaseProps<T> {
  className?: string;
  keyname?: Path<T>;
  placeholder?: string;
  label?: string;
  errorMessage?: string;
  fontSize?: number;
  // onChange: (v: string) => void;
}

// 1.뼈대 만들기

export const TextAreaBase = <T extends FieldValues>({
  className,
  placeholder,
  keyname,
}: ITextAreaBaseProps<T>) => {
  const { register } = useFormContext<T>();
  return (
    <textarea
      className={className}
      placeholder={placeholder}
      {...register(keyname as Path<T>)}
    />
  );
};

export const FormTextAreaLbErr = <T extends FieldValues>(
  props: ITextAreaBaseProps<T>,
) => {
  // // 1. useFormContext를 호출하여 watch 또는 getValues를 가져옵니다.
  // const { watch } = useFormContext<T>();

  // // 2. keyname에 해당하는 현재 값을 실시간으로 관찰합니다.
  // const currentValue = watch(props.keyname as Path<T>);
  const { control } = useFormContext<T>();
  return (
    <div className="flex flex-col gap-2 ">
      <RequiredLabel>{props.label}</RequiredLabel>
      <Controller
        name={props.keyname as Path<T>}
        control={control}
        render={({ field }) => (
          <ReactQuill
            {...field} // value와 onChange가 자동으로 들어갑니다.
            className="[&_.ql-container]:h-[480px] [&_.ql-container]:text-base"
            placeholder={props.placeholder}
          />
        )}
      />
      <ErrorComment size={12}>{props.errorMessage}</ErrorComment>
    </div>
  );
};
