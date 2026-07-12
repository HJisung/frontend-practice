"use client";

import { useBoardsWrite } from "./hook";
import styles from "./styles.module.css";
import { BoardWriteDefaultValues, IBoardWriteProps } from "./types";
import Link from "next/link";
import { Zipcode } from "./_component/address";
import {
  FormInputLbErr,
  FormInputLbErrReq,
  FormTextAreaLbErr,
} from "@/ui/inputs";
import { FormProvider } from "react-hook-form";
import { ImagePrintUI } from "../product/write/_comonent/addImage";

export default function BoardWrite<T extends BoardWriteDefaultValues>({
  isEdit,
  boardId,
  form,
  onSubmit,
}: IBoardWriteProps<T>) {
  const { handleSubmit, errors, images } = useBoardsWrite<T>({ form });

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.newFrame}>
          <h1 className={styles.newTitle}>게시글 {isEdit ? "수정" : "등록"}</h1>
          <div className={styles.newWrPsFrame}>
            <div className={styles.newInputFrame}>
              <FormInputLbErrReq
                type="text"
                label="작성자"
                keyname="writer"
                placeholder="작성자 이름을 입력해주세요."
                disable={isEdit}
                errorMessage={String((errors as any)?.writer?.message ?? "")}
              />
            </div>
            <div className={styles.newInputFrame}>
              <FormInputLbErrReq
                type="password"
                label="비밀번호"
                keyname="password"
                placeholder="비밀번호를 입력해주세요."
                errorMessage={String((errors as any)?.password?.message ?? "")}
              />
            </div>
          </div>

          <div className={styles.underline}></div>

          <div className={styles.newInputFrame}>
            <FormInputLbErrReq
              type="text"
              label="제목"
              keyname="title"
              placeholder="제목을 입력해주세요."
              errorMessage={String((errors as any)?.title?.message ?? "")}
            />
          </div>

          <div className={styles.underline}></div>

          <div className={styles.newInputFrame}>
            <FormTextAreaLbErr
              label="내용"
              keyname="contents"
              placeholder="내용을 입력해주세요."
              errorMessage={String((errors as any)?.contents?.message ?? "")}
            />
          </div>

          <Zipcode keyname="boardAddress" />

          <div className={styles.underline}></div>

          <div className={styles.newInputFrame}>
            <FormInputLbErr
              type="text"
              label="유튜브 링크"
              keyname="youtubeUrl"
              placeholder="유튜브링크를 입력해주세요."
              errorMessage={String((errors as any)?.youtubeUrl?.message ?? "")}
            />
          </div>

          <div className={styles.underline}></div>

          <div className={styles.newInputFrame}>
            <ImagePrintUI images={images} keyname="images" />
          </div>
          <div className={styles.addFrame}></div>
          <div className={styles.btnFrame}>
            <Link
              href={`${isEdit ? "/boards/" + boardId : "/"}`}
              className={styles.cancelBtn}
            >
              취소
            </Link>
            <button className={styles.summitBtn}>
              {isEdit ? "수정" : "등록"}하기
            </button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
