import { UserRole } from '#enums/user_role'
import User from '#models/user'
import { registerValidator } from '#validators/auth'
import type { HttpContext } from '@adonisjs/core/http'

export default class RegisterController {
  public async index({ inertia }: HttpContext) {
    return inertia.render('auth/register')
  }

  async store({ request, response }: HttpContext) {
    const input = await request.validateUsing(registerValidator)

    await User.create({
      name: input.name,
      email: input.email,
      password: input.password,
      avatarUrl: 'https://ui-avatars.com/api/?name=' + input.name,
      roleId: UserRole.user,
    })

    return response.redirect().toRoute('auth.login.index')
  }
}
