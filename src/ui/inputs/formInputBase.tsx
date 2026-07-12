"use client";

import { FieldValues, Path, useFormContext } from "react-hook-form";

import { HTMLInputTypeAttribute } from "react";
import { ErrorComment } from "../feedback";
import { RequiredLabel } from "../label";

interface IInputBaseProps<T> {
  className?: string;
  type: HTMLInputTypeAttribute;
  keyname: Path<T>;
  placeholder?: string;
  label?: string;
  errorMessage?: string;
  fontSize?: number;
  disable?: boolean;
}

// 1.뼈대 만들기
export default function InputBase<T extends FieldValues>(
  props: IInputBaseProps<T>,
) {
  const { register } = useFormContext<T>();
  return (
    <input
      className={props.className}
      placeholder={props.placeholder}
      type={props.type || "text"}
      disabled={props.disable || false}
      {...register(props.keyname)}
    />
  );
}
export function FormInput<T extends FieldValues>(props: IInputBaseProps<T>) {
  return (
    <InputBase<T>
      className="
        w-full
        h-12
        px-4 py-3
        border border-[#d4d3d3]
        rounded-lg
        text-black
        placeholder:text-[#ababab]
        "
      {...props}
    />
  );
}
export function FormInputLbErr<T extends FieldValues>(
  props: IInputBaseProps<T>,
) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className={`h-6 ] font-[400]`}
        style={{ fontSize: props.fontSize ?? 16 }}
      >
        {props.label}
      </div>{" "}
      <FormInput<T> {...props} />
      <ErrorComment size={12}>{props.errorMessage}</ErrorComment>
    </div>
  );
}

export function FormInputLbErrReq<T extends FieldValues>(
  props: IInputBaseProps<T>,
) {
  return (
    <div className="flex flex-col gap-2">
      <RequiredLabel fontSize={props.fontSize}>{props.label}</RequiredLabel>{" "}
      <FormInput<T> {...props} />
      <ErrorComment size={12}>{props.errorMessage}</ErrorComment>
    </div>
  );
}
