import User from '#models/user'
import { loginValidator } from '#validators/auth'
import type { HttpContext } from '@adonisjs/core/http'

export default class LoginController {
  async index({ inertia }: HttpContext) {
    return inertia.render('auth/login')
  }

  async store({ request, response, auth }: HttpContext) {
    const input = await request.validateUsing(loginValidator)

    const user = await User.verifyCredentials(input.email, input.password)

    await auth.use('web').login(user)

    return response.redirect('/')
  }
}
