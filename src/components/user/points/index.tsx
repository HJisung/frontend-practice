"use client";

import { useRouter, useSearchParams } from "next/navigation";
import styles from "./styles.module.css";
import TransactionPanel from "./pannel/transactionPanel";
import { FetchBoardsDocument } from "@/commons/graphql/graphql";
import { useQuery } from "@apollo/client";

export default function UserPoints() {
  const router = useRouter();
  const sp = useSearchParams();
  const tab = sp.get("tab") ?? "ALL";
  const { data } = useQuery(FetchBoardsDocument);
  return (
    <div className={styles.userTransactionWrapper}>
      <div className={styles.tabMenuFrame}>
        <button
          className={`${styles.menuTab} ${tab === "ALL" ? styles.currentTab : ""}`}
          onClick={() => router.push("/user/points?tab=ALL")}
        >
          전체
        </button>
        <button
          className={`${styles.menuTab} ${tab === "CHARGE" ? styles.currentTab : ""}`}
          onClick={() => router.push("/user/points?tab=CHARGE")}
        >
          충전내역
        </button>
        <button
          className={`${styles.menuTab} ${tab === "PURCHASE" ? styles.currentTab : ""}`}
          onClick={() => router.push("/user/points?tab=PURCHASE")}
        >
          구매내역
        </button>
        <button
          className={`${styles.menuTab} ${tab === "SALES" ? styles.currentTab : ""}`}
          onClick={() => router.push("/user/points?tab=SALES")}
        >
          판매내역
        </button>
      </div>
      <div></div>
      {tab === "ALL" && <TransactionPanel data={data} keyword="" />}
      {tab === "CHARGE" && <TransactionPanel data={data} keyword="" />}
      {tab === "PURCHASE" && <TransactionPanel data={data} keyword="" />}
      {tab === "SALES" && <TransactionPanel data={data} keyword="" />}
    </div>
  );
}
