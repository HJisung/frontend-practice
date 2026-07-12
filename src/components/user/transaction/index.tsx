"use client";

import { useRouter, useSearchParams } from "next/navigation";
import styles from "./styles.module.css";
import TransactionPanel from "./pannel/transactionPanel";
import { FetchBoardsDocument } from "@/commons/graphql/graphql";
import { useQuery } from "@apollo/client";

export default function UserTransaction() {
  const router = useRouter();
  const sp = useSearchParams();
  const tab = sp.get("tab") ?? "TRANSACTION";
  const { data } = useQuery(FetchBoardsDocument);
  return (
    <div className={styles.userTransactionWrapper}>
      <div className={styles.tabMenuFrame}>
        <button
          className={`${styles.menuTab} ${tab === "TRANSACTION" ? styles.currentTab : ""}`}
          onClick={() => router.push("/user?tab=TRANSACTION")}
        >
          나의 상품
        </button>
        <button
          className={`${styles.menuTab} ${tab === "BOOKMARKS" ? styles.currentTab : ""}`}
          onClick={() => router.push("/user?tab=BOOKMARKS")}
        >
          북마크
        </button>
      </div>
      <div></div>
      {tab === "TRANSACTION" && <TransactionPanel data={data} keyword="" />}
      {tab === "BOOKMARKS" && <TransactionPanel data={data} keyword="" />}
    </div>
  );
}
