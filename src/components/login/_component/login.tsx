"use client";
import { useAccessTokenStore } from "@/commons/stores/access-token-store";

import {
  LoginUserDocument,
  LoginUserMutationVariables,
} from "@/commons/graphql/graphql";
import { useMutation } from "@apollo/client";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginButton } from "@/ui/buttons";
import { loginFormSchema } from "../schema";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FormInput } from "@/ui/inputs";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState(false);
  const [loginUser] = useMutation(LoginUserDocument);
  const { setAccessToken } = useAccessTokenStore();
  const methods = useForm<LoginUserMutationVariables>({
    resolver: zodResolver(loginFormSchema),
    mode: "onChange",
  });
  const { handleSubmit } = methods;
  const triggerError = () => {
    setError(false);
    requestAnimationFrame(() => setError(true));
  };

  const onClickLogin = async (data: LoginUserMutationVariables) => {
    try {
      // 로그인 뮤테이션해서 accesstoken 받아오기
      const result = await loginUser({
        variables: {
          ...data,
        },
      });

      const accessToken = result.data?.loginUser.accessToken;
      if (!accessToken) {
        triggerError();
        return;
      }

      setAccessToken(accessToken);
      localStorage.setItem("accessToken", accessToken);

      // setError(false);
      router.push("/");
      // alert(`${email} ${password} 로그인 성공`);
    } catch (error) {
      // triggerError();
      if (error instanceof Error) {
        triggerError();
        return;
      }
    }
  };

  return (
    <div className="flex justify-center">
      <div className="w-[320px] flex flex-col gap-3">
        <div className="text-center">{"트립트립에 로그인 하세요."}</div>
        <FormProvider {...methods}>
          <form
            onSubmit={handleSubmit(onClickLogin, triggerError)}
            className="flex flex-col gap-2 "
          >
            <div className={`${error ? "animate-shake" : ""}`}>
              <div className="flex flex-col gap-3">
                <FormInput
                  type="text"
                  placeholder="이메일을 입력해주세요"
                  keyname="email"
                />
                <FormInput
                  type="password"
                  placeholder="비밀번호를 입력해주세요"
                  keyname="password"
                />

                <div className="font-[400] text-[#F66A6A] text-[12px] pl-2">
                  {error ? "아이디 또는 비밀번호를 확인해 주세요." : ""}
                </div>
              </div>
            </div>
            <LoginButton>로그인</LoginButton>
          </form>
        </FormProvider>
        <button
          className="text-sm font-[400] text-[#333333]"
          onClick={() => router.push("/login/join")}
        >
          회원가입
        </button>
      </div>
    </div>
  );
}
