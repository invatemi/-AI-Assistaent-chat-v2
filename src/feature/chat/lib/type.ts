export * from "./type.ts"
export type * from "./type.ts"
import { z } from "zod"

export const chatMessageSchema = z.string()
    .min(1, "Сообщение не может быть пустым")
    .max(1000, "Сообщение слишком длинное")