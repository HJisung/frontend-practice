import { z } from "zod";

// 기존 스키마 (Create용)
export const createBoardSchema = z.object({
  writer: z.string().min(1, { message: "작성자를 입력해주세요." }),
  password: z.string().min(1, { message: "비밀번호를 입력해주세요." }),
  title: z.string().min(1, { message: "제목을 입력해주세요." }),
  contents: z
    .string({
      required_error: "내용을 입력해주세요.",
    })
    .min(1, { message: "내용을 입력해주세요." }),

  boardAddress: z
    .object({
      zipcode: z.string().optional(),
      address: z.string().optional(),
      addressDetail: z.string().optional(),
    })
    .optional(),

  images: z.array(z.string()).optional().default([]),
  youtubeUrl: z.string().optional(),
});
export type createBoardSchemaInput = z.infer<typeof createBoardSchema>;
// 2. 업데이트용 스키마 (모든 필드를 optional로 변경)
// .partial()은 최상위 depth의 모든 키를 optional로 만들어줍니다.
export const updateBoardSchema = createBoardSchema.partial();

export type UpdateBoardSchemaInput = z.infer<typeof updateBoardSchema>;
