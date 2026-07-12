"use client";
import Image from "next/image";
import styles from "./styles.module.css";
import { useBoardDetail } from "./hook";
import { DislikeOutlined, LikeOutlined, LinkOutlined } from "@ant-design/icons";
import { Tooltip } from "antd";
import ReactPlayer from "react-player";
import { FetchBoardQuery } from "@/commons/graphql/graphql";
import { UserProfile } from "@/ui/avatar";
import { Divider } from "@/ui/layout";
import { DetailDate } from "@/ui/date";
import Dompurify from "dompurify";
export default function BoardDetail({
  boardId,
  data,
}: {
  boardId: string;
  data?: FetchBoardQuery | undefined;
}) {
  const { onClickBoardEdit, onClickLike, onClickDisLike, onClickBoardList } =
    useBoardDetail({
      boardId,
    });

  return (
    <div className={styles.detailBody}>
      <div className={styles.detailTitle}>{data?.fetchBoard.title}</div>

      <div className={styles.detailInfoFrame}>
        <div className={styles.detailInfoRow}>
          <div className={styles.detailProfileFrame}>
            <UserProfile name={data?.fetchBoard.writer ?? ""} size={24} />
          </div>
          <DetailDate date={data?.fetchBoard.createdAt} fontSize={14} />
        </div>

        <Divider />

        <div className={styles.detailMetadataFrame}>
          <Image
            src="/assets/link.png"
            className={styles.detailIcon}
            width={0}
            height={0}
            sizes="100vw"
            alt="아이콘"
          />
          <Tooltip title={data?.fetchBoard.boardAddress?.address}>
            <LinkOutlined />
          </Tooltip>
        </div>
      </div>
      <div>
        {data?.fetchBoard.images?.map((el, i) =>
          el ? (
            <Image
              key={i}
              src={`https://storage.googleapis.com/${el}`}
              className={styles.detailPic}
              width={0}
              height={0}
              sizes="100vw"
              alt="아이콘"
            />
          ) : (
            ""
          ),
        )}
      </div>

      {typeof window !== "undefined" ? (
        <div
          dangerouslySetInnerHTML={{
            __html: Dompurify.sanitize(data?.fetchBoard?.contents ?? ""),
          }}
        ></div>
      ) : (
        <div></div>
      )}

      {data?.fetchBoard.youtubeUrl && (
        <div className={styles.detailYoutubeThumbnail}>
          {/* <Image
            src="/assets/neotube.png"
            className={styles.detailYoutube}
            width={0}
            height={0}
            sizes="100vw"
            alt="아이콘"
          /> */}
          <div className={styles.videoWrapper}>
            <ReactPlayer
              url={data?.fetchBoard.youtubeUrl ?? ""}
              controls
              width="100%"
              height="100%"
            />
          </div>
        </div>
      )}
      <div className={styles.detailGoodOrBad}>
        <div className={styles.detailLikedFrame} onClick={onClickLike}>
          <LikeOutlined style={{ color: "#f66a6a" }} />
          <div className={styles.detailGoodPoint}>
            {data?.fetchBoard.likeCount}
          </div>
        </div>
        <div className={styles.detailLikedFrame} onClick={onClickDisLike}>
          <DislikeOutlined />
          <div className={styles.detailBadPoint}>
            {data?.fetchBoard.dislikeCount}
          </div>
        </div>
      </div>

      <div className={styles.BtnFrame}>
        <button className={styles.detailBtn} onClick={onClickBoardList}>
          <Image
            src="/assets/hamberger.png"
            className={styles.detailIcon}
            width={0}
            height={0}
            sizes="100vw"
            alt="아이콘"
          />{" "}
          목록으로
        </button>
        <button className={styles.detailBtn} onClick={onClickBoardEdit}>
          <Image
            src="/assets/pencil.png"
            className={styles.detailIcon}
            width={0}
            height={0}
            sizes="100vw"
            alt="아이콘"
          />{" "}
          수정하기
        </button>
      </div>
      <Divider />
    </div>
  );
}
