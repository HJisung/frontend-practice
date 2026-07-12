"use client";
import { RightOutlined, WalletOutlined } from "@ant-design/icons";
import styles from "./styles.module.css";
import { usePathname, useRouter } from "next/navigation";

import { useQuery } from "@apollo/client";
import { FetchUserLoggedInDocument } from "@/commons/graphql/graphql";
import { UserProfile } from "@/ui/avatar";
import { Divider } from "@/ui/layout";

export default function UserMain() {
  const router = useRouter();
  const pathname = usePathname();
  const { data } = useQuery(FetchUserLoggedInDocument);
  const isActive = (path: string) => pathname === path;

  return (
    <div className={styles.userMainWrapper}>
      <div className={styles.userMainHeader}>마이 페이지</div>
      <div className={styles.userInfoFrame}>
        <div className={styles.userInfoTitle}>내 정보</div>
        {/* 프로필 사진, 이름 */}
        <UserProfile
          picture={data?.fetchUserLoggedIn.picture ?? ""}
          name={data?.fetchUserLoggedIn.name}
        />

        <Divider />

        <div className={styles.userInfoPointFrame}>
          <WalletOutlined />
          <div className={styles.userInfoPointCash}>
            {data?.fetchUserLoggedIn.userPoint?.amount.toLocaleString("ko-KR")}{" "}
            P
          </div>
        </div>

        <Divider />

        <div className={styles.sectionFrame}>
          <div
            className={`${styles.sectionRow} ${isActive("/user") ? styles.active : ""}`}
            onClick={() => router.push("/user")}
          >
            <span>거래내역&북마크</span>
            <RightOutlined />
          </div>
          <div
            className={`${styles.sectionRow} ${isActive("/user/points") ? styles.active : ""}`}
            onClick={() => router.push("/user/points")}
          >
            <span>포인트 사용 내역</span>
            <RightOutlined />
          </div>
          <div
            className={`${styles.sectionRow} ${isActive("/user/password") ? styles.active : ""}`}
            onClick={() => router.push("/user/password")}
          >
            <span>비밀번호 변경</span>
            <RightOutlined />
          </div>
        </div>
      </div>
    </div>
  );
}
