"use client";

import styles from "./styles.module.css";
import { RightOutlined } from "@ant-design/icons";
import { usePathname, useRouter } from "next/navigation";
import { gql, useQuery } from "@apollo/client";
import { useState } from "react";
import { FetchUserLoggedInDocument } from "@/commons/graphql/graphql";
import HeaderProfile from "./_component/headerProfile/profile";
import HeaderNav from "./_component/headerNav/navber";

export const FETCH_USER_LOGGEDIN = gql`
  query fetchUserLoggedIn {
    fetchUserLoggedIn {
      email
      name
      picture
      userPoint {
        amount
      }
    }
  }
`;
type HeaderMode = "tripTalk" | "product" | "user" | undefined;

function getHeaderMode(pathname: string): HeaderMode {
  if (pathname === "/" || pathname.startsWith("/boards")) return "tripTalk";
  if (pathname.startsWith("/product")) return "product";
  if (pathname.startsWith("/user")) return "user";
}

export default function LayoutHeader() {
  const { data } = useQuery(FetchUserLoggedInDocument);
  const [openProfile, setOpenProfile] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  const headerMode = getHeaderMode(pathname);

  return (
    <div className={styles.headerWrapper}>
      <HeaderNav mode={headerMode} />
      <div className="relative">
        {data ? (
          <HeaderProfile
            openProfile={openProfile}
            setOpenProfile={setOpenProfile}
            user={data.fetchUserLoggedIn}
          ></HeaderProfile>
        ) : (
          <button
            className={`${styles.headerLoginBtn} whitespace-nowrap`}
            onClick={() => router.push("/login")}
          >
            로그인 <RightOutlined />
          </button>
        )}
      </div>
    </div>
  );
}
