import { Modal, Rate } from "antd";
import CommentWrite from "../comment-write";
import Image from "next/image";
import { useCommentItem } from "./hook";
import { FetchBoardCommentsQuery } from "@/commons/graphql/graphql";
import styles from "./styles.module.css";
import { CloseOutlined } from "@ant-design/icons";
export default function CommentListItem({
  el,
  boardId,
}: {
  el: FetchBoardCommentsQuery["fetchBoardComments"][0];
  boardId: string;
}) {
  const {
    modalType,
    setIsEdit,
    isEdit,
    isModalOpen,
    error,
    onChangePassword,
    handleModalError,
    onClickCommentDel,
    handleModalClose,
    setModalType,
  } = useCommentItem({ boardId });
  return (
    <>
      {isEdit ? (
        <CommentWrite
          isEdit={true}
          boardId={boardId}
          onSuccess={() => {
            // 수정 성공 시: refetch + 수정 모드 종료
            // refetch({ boardId: boardId });
            setIsEdit(false);
          }}
          data={el}
        />
      ) : (
        <div className={styles.commentFrame}>
          {/* 모달타입으로 만드는 에러 & 비밀번호 처리 모달 */}
          <Modal
            title={error ? "오류" : "비밀번호 입력"}
            closable={{ "aria-label": "Custom Close Button" }}
            open={isModalOpen}
            onOk={error ? handleModalError : () => onClickCommentDel(el._id)}
            onCancel={error ? handleModalError : handleModalClose}
          >
            {modalType === "error" && <p>{error}</p>}
            {modalType === "password" && (
              <>
                비밀번호: <input type="password" onChange={onChangePassword} />
              </>
            )}
          </Modal>
          {/* {isModalOpen && (
                    <Modal
                      title={error ? "Error" : ""}
                      closable={{ "aria-label": "Custom Close Button" }}
                      open={isModalOpen}
                      onOk={error ? handleModalError : handleModalOpen}
                      onCancel={error ? handleModalError : handleModalOpen}
                    >
                      {" "}
                      {error ? (
                        <p>error</p>
                      ) : (
                        <DaumPostcodeEmbed onComplete={handleComplete} />
                      )}{" "}
                    </Modal>
                  )} 조건부 랜더링으로 만드는 에러 & 비밀번호 모달*/}
          <div className={styles.commentInfo}>
            <div className={styles.commentInfoLeft}>
              <Image
                src="/assets/profile_image.png"
                className={styles.commentWriterIcon}
                width={0}
                height={0}
                sizes="100vw"
                alt="아이콘"
              />
              <div className={styles.commentWriter}>{el.writer}</div>
              <Rate disabled defaultValue={el.rating} />
            </div>
            <div className={styles.commentInfoRight}>
              <Image
                src="/assets/pencil.png"
                className={styles.commentEdit}
                onClick={() => setIsEdit(true)}
                width={0}
                height={0}
                sizes="100vw"
                alt="아이콘"
              />
              <button
                id={el._id}
                onClick={() => setModalType("password")}
                className={styles.commentDelBtn}
              >
                <CloseOutlined />
              </button>
            </div>
          </div>

          <div className={styles.commentContents}>{el.contents}</div>
          <div className={styles.commentCreatedAt}>
            {el.createdAt.slice(0, 10)}
          </div>
        </div>
      )}
    </>
  );
}
