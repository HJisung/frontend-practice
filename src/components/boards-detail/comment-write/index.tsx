"use client";
import Image from "next/image";
import styles from "./styles.module.css";
import { ICommentWriteProps } from "./types";
import { useCommentWrite } from "./hook";
import { Modal, Rate } from "antd";

export default function CommentWrite(props: ICommentWriteProps) {
  const {
    MAX_LENGTH,
    writer,
    password,
    rating,
    setRating,
    disabled,
    contents,
    onChangeWriter,
    onChangePassword,
    onChangeContents,
    handleCommentClick,
    handleModalOpen,
    isModalOpen,
    error,
  } = useCommentWrite({
    isEdit: props.isEdit,
    boardId: props.boardId,
    onSuccess: props.onSuccess,
    data: props.data,
  });

  return (

      
      <div className={styles.commentWriteBody}>
        <Modal
        title="Error"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleModalOpen}
        onCancel={handleModalOpen}
        >
          <p>{error}</p>
        </Modal>
        {/* header */}
        {!props.isEdit &&
        <div className={styles.commentWriteHeader}>
          <Image
            src="/assets/comment.png"
            className={styles.detailIcon}
            width={0}
            height={0}
            sizes="100vw"
            alt="아이콘"
          />
          댓글
        </div>}
        {/* star */}

        <div className={styles.commentStarFrame}>
          <Rate value={rating} onChange={setRating} />
        </div>

        {/* input Table */}
        <div className={styles.commentInputFrame}>
          <div className={styles.commentInfoFrame}>
            <div className={styles.commentInfoBox}>
              <div className={styles.commentInputLabel}>작성자</div>
              <input
                type="text"
                value={writer}
                className={styles.commentWriteInput}
                placeholder="작성자를 입력해 주세요."
                onChange={onChangeWriter}
                disabled={props.isEdit}
              />
            </div>
            <div className={styles.commentInfoBox}>
              <div className={styles.commentInputLabel}>비밀번호</div>
              <input
                type="password"
                value={password}
                className={styles.commentWriteInput}
                placeholder="비밀번호를 입력해 주세요."
                onChange={onChangePassword}
              />
            </div>
          </div>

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
            {props.isEdit && (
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
              {props.isEdit ? "수정하기" : "등록하기"}
            </button>
          </div>
        </div>
      </div>

  );
}
