"use client";

import Image from "next/image";

import JoinInput from "./_component/join";

import { useRouter } from "next/navigation";

import LoginForm from "./_component/login";

export default function Login({ isLogin }: { isLogin: boolean }) {
  const router = useRouter();

  return (
    <div className="flex w-[100vw] h-[100vh]">
      {/* 로그인 폼 */}
      <main className="w-[400px] px-10 pt-[30vh] flex flex-col gap-6 items-center">
        <div
          className="relative w-[120px] h-[80px] overflow-hidden"
          onClick={() => router.push("/")}
        >
          <Image src="/assets/logo.png" alt="로고" fill sizes="100vw" />
        </div>

        <div className="font-[600] text-lg">
          {isLogin ? "트립트립에 오신걸 환영합니다" : "회원가입"}
        </div>

        {/* 입력섹션 */}
        <section className="w-full flex flex-col gap-4">
          <div>{isLogin ? <LoginForm /> : <JoinInput />}</div>
        </section>
      </main>

      {/* 로그인 배경 그림 */}
      <div className="relative flex-1 w-full overflow-hidden">
        <Image
          src="/assets/loginImg.png"
          alt="로그인화면 이미지"
          className="object-cover"
          fill
          sizes="100%"
        />
      </div>
    </div>
  );
}
