import { z } from "zod";

export const createTravelproductSchema = z.object({
  name: z.string().min(1, { message: "상품명 입력해주세요." }),
  remarks: z.string().min(1, { message: "한줄 요약을 입력해주세요." }),
  contents: z
    .string({
      required_error: "상품 설명을 입력해주세요.", // 아예 데이터가 없을 때
      invalid_type_error: "상품 설명을 입력해주세요.",
    })
    .min(1, { message: "상품 설명을 입력해주세요." }),
  price: z.coerce
    .number({ message: "가격을 입력해주세요" })
    .min(1, { message: "가격은 1원 이상이어야 합니다" }),
  tags: z.array(z.string()).min(1).optional(),
  travelproductAddress: z.object({
    zipcode: z.string().min(1, { message: "우편번호를 입력해주세요." }),
    address: z.string().min(1, { message: "주소를 입력해주세요" }),
    addressDetail: z.string().optional(),
    lat: z.number(),
    lng: z.number(),
  }),
  images: z.array(z.string()).min(1).optional(),
});
export type CreateTravelproductSchemaInput = z.infer<
  typeof createTravelproductSchema
>;
export const updateTravelproductSchema = createTravelproductSchema.partial();
// export const updateTravelproductSchema = z.object({
//   name: z.string().min(1).optional(),
//   remarks: z.string().min(1).optional(),
//   contents: z.string().min(1).optional(),
//   price: z.coerce
//     .number({ message: "가격을 입력해주세요" })
//     .min(1, { message: "가격은 1원 이상이어야 합니다" })
//     .optional(),
//   tags: z.array(z.string()).optional(),
//   travelproductAddress: z
//     .object({
//       zipcode: z.string().min(1).optional(),
//       address: z.string().min(1).optional(),
//       addressDetail: z.string().optional(),
//       lat: z.number().optional(),
//       lng: z.number().optional(),
//     })
//     .optional(),
//   images: z.array(z.string()).optional(),
// });
export type UpdateTravelproductSchemaInput = z.infer<
  typeof updateTravelproductSchema
>;
