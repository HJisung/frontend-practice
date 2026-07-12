import Image from "next/image";
import { useRouter } from "next/navigation";
import styles from "./styles.module.css";
export default function HeaderNav({ mode }: { mode: string | undefined }) {
  const router = useRouter();
  return (
    <div className={styles.headerLeftFrame}>
      <Image
        src="/assets/logo.png"
        alt="로고"
        width={56}
        height={32}
        style={{ marginRight: "10px", cursor: "pointer" }}
        onClick={() => router.push("/")}
      />
      <div className={styles.headerNavFrame}>
        <div
          className={`${styles.headerItem} ${
            mode === "tripTalk" ? styles.headerCurrentItem : ""
          } whitespace-nowrap`}
          onClick={() => router.push("/")}
        >
          트립토크
        </div>

        <div
          className={`${styles.headerItem} ${
            mode === "product" ? styles.headerCurrentItem : ""
          } whitespace-nowrap`}
          onClick={() => router.push("/product")}
        >
          숙박권구매
        </div>

        <div
          className={`${styles.headerItem} ${
            mode === "user" ? styles.headerCurrentItem : ""
          } whitespace-nowrap`}
          onClick={() => router.push("/user")}
        >
          마이페이지
        </div>
      </div>
    </div>
  );
}
