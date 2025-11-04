import vine from '@vinejs/vine'
import { Infer } from '@vinejs/vine/types'

export const registerSchema = vine.object({
  name: vine.string(),
  email: vine
    .string()
    .email()
    .unique(async (db, value) => {
      const user = await db.from('users').where('email', '=', value).first()

      return !user
    }),
  password: vine.string().minLength(8),
})

export const registerValidator = vine.compile(registerSchema)

export type RegisterInput = Infer<typeof registerSchema>

export const loginSchema = vine.object({
  email: vine.string().email(),
  password: vine.string().minLength(8),
})

export const loginValidator = vine.compile(loginSchema)

export type LoginInput = Infer<typeof loginSchema>
