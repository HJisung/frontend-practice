"use client";
import { gql, useMutation } from "@apollo/client";
import styles from "./styles.module.css";
import { useState } from "react";
import FormInput from "@/commons/components/Input-component/formInput";
import { useRouter } from "next/navigation";

const RESET_USER_PASSWORD = gql`
  mutation resetUserPassword($password: String!) {
    resetUserPassword(password: $password)
  }
`;

export default function UserPassword() {
  const router = useRouter();
  const [resetUserPassword] = useMutation(RESET_USER_PASSWORD);
  const [password, setPassword] = useState("");
  const [passwordCheck, setPasswordCheck] = useState("");
  const [error, setError] = useState(false);
  const triggerError = () => {
    setError(false);
    requestAnimationFrame(() => setError(true));
  };
  const onClickJoin = async () => {
    try {
      if (!password || !passwordCheck) {
        triggerError();
        return;
      }

      if (password !== passwordCheck) {
        triggerError();
        return;
      }

      const result = await resetUserPassword({
        variables: { password },
      });
      if (result.data.resetUserPassword === true) {
        setPassword("");
        setPasswordCheck("");
        alert(`비밀번호 변경이 완료되었습니다.`);
        router.push("/");
      }
      // setError(false);
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert("알 수 없는 오류가 발생했습니다.");
      }
    }
  };
  return (
    <div className={`${error ? "animate-shake" : ""}`}>
      <div className={styles.passwordWrapper}>
        <div className={styles.passwordTitle}>비밀번호 변경</div>
        <FormInput
          label="비밀번호"
          type="password"
          value={password}
          placeholder="비밀번호를 입력해주세요"
          onChange={setPassword}
          errorMessage={!password && error ? "비밀번호를 입력해주세요" : null}
        />

        <FormInput
          label="비밀번호 확인"
          type="password"
          value={passwordCheck}
          placeholder="비밀번호를 다시 입력해주세요"
          onChange={setPasswordCheck}
          errorMessage={
            !passwordCheck && error
              ? "비밀번호를 입력해주세요"
              : password !== passwordCheck
                ? "비밀번호가 일치하지 않습니다"
                : null
          }
        />
        <button className={styles.passwordBtn} onClick={onClickJoin}>
          비밀번호 변경
        </button>
      </div>
    </div>
  );
}
