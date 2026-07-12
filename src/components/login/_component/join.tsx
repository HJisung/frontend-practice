"use client";

import { FormProvider, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { joinFormSchema, JoinFormValues } from "../schema";
import { FormInputLbErrReq } from "@/ui/inputs";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CongratsModal from "./modal";
import { CreateUserDocument, CreateUserInput } from "@/commons/graphql/graphql";
import { useMutation } from "@apollo/client";
import { LoginButton } from "@/ui/buttons";

// const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function toCreateUserInput(values: JoinFormValues): CreateUserInput {
  const { passwordConfirm, ...rest } = values;
  console.log(passwordConfirm[0]); // 에러 없애기용

  return rest; // { email, name, password }
}

export default function JoinInput() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  const [createUser] = useMutation(CreateUserDocument);

  const methods = useForm<JoinFormValues>({
    resolver: zodResolver(joinFormSchema),
    // mode: "onChange",
  });

  const {
    handleSubmit,
    formState: { errors },
  } = methods;

  const triggerError = () => {
    setError(false);
    requestAnimationFrame(() => setError(true));
  };

  const onClickJoin = async (data: JoinFormValues) => {
    try {
      const createUserInput = toCreateUserInput(data);
      await createUser({
        variables: {
          createUserInput,
        },
      });
      // if(result.data.createUser.)
      // setError(false);
      // alert(`${email} ${password} ${passwordCheck} ${name} 로그인 성공`);
      setOpen(true);
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert("알 수 없는 오류가 발생했습니다.");
      }
    }
  };
  const onClickButton = () => {
    setOpen(false);
    router.push("/login");
  };
  return (
    <div>
      <CongratsModal
        open={open}
        title="회원가입을 축하 합니다!"
        onClose={() => setOpen(false)}
        onClickButton={onClickButton}
      />

      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onClickJoin, triggerError)}
          className="flex flex-col gap-3"
        >
          <div className={`${error ? "animate-shake" : ""}`}>
            <div className="flex flex-col gap-3">
              <FormInputLbErrReq<JoinFormValues>
                label="이메일"
                type="text"
                placeholder="이메일을 입력해주세요"
                keyname="email"
                errorMessage={errors.email?.message}
              />

              <FormInputLbErrReq<JoinFormValues>
                label="이름"
                type="text"
                placeholder="이름을 입력해주세요"
                keyname="name"
                errorMessage={errors.name?.message}
              />

              <FormInputLbErrReq<JoinFormValues>
                label="비밀번호"
                type="password"
                placeholder="비밀번호를 입력해주세요"
                keyname="password"
                errorMessage={errors.password?.message}
              />

              <FormInputLbErrReq<JoinFormValues>
                label="비밀번호 확인"
                type="password"
                placeholder="비밀번호를 다시 입력해주세요"
                keyname="passwordConfirm"
                errorMessage={errors.passwordConfirm?.message} // ✅ 여기서 뽑음
              />
            </div>
          </div>
          <LoginButton>회원가입</LoginButton>
        </form>
      </FormProvider>
    </div>
  );
}
