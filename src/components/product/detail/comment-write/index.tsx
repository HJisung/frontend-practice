"use client";
import Image from "next/image";
import styles from "./styles.module.css";
import { ICommentWriteProps } from "./types";
import { useCommentWrite } from "./hook";

export default function CommentWrite(props: ICommentWriteProps) {
  const {
    isEdit,
    MAX_LENGTH,
    disabled,
    contents,
    onChangeContents,
    handleCommentClick,
  } = useCommentWrite({
    mode: props.mode,
    travelproductId: props.travelproductId,
    onSuccess: props.onSuccess,
    data: props.data,
  });

  return (
    <div className={styles.commentWriteBody}>
      {/* header */}
      {props.mode === "questionCreate" && (
        <div className={styles.commentWriteHeader}>
          <Image
            src="/assets/comment.png"
            className={styles.detailIcon}
            width={0}
            height={0}
            sizes="100vw"
            alt="아이콘"
          />
          문의하기
        </div>
      )}

      {/* input Table */}

      <div className={styles.commentInputFrame}>
        <div className={styles.commentTextBox}>
          <textarea
            placeholder="댓글을 입력해 주세요."
            maxLength={MAX_LENGTH}
            value={contents}
            onChange={onChangeContents}
            className={styles.commentTextarea}
          />
          <div
            style={{
              position: "absolute",
              right: "12px",
              bottom: "12px",
              fontSize: "12px",
              color: "#999",
            }}
          >
            {contents.length}/{MAX_LENGTH}
          </div>
        </div>

        <div className={styles.commentBtnBox}>
          {props.mode !== "questionCreate" && (
            <button
              onClick={() => props.onSuccess?.()}
              className={styles.commentEditCancelBtn}
            >
              취소
            </button>
          )}
          <button
            onClick={handleCommentClick}
            className={styles.commentWriteBtn}
            disabled={disabled}
          >
            {isEdit
              ? "수정하기"
              : props.mode === "questionCreate"
                ? "문의하기"
                : "답변하기"}
          </button>
        </div>
      </div>
    </div>
  );
}
