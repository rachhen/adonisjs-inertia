import type { HttpContext } from '@adonisjs/core/http'

export default class SessionController {
  public async destroy({ auth, response }: HttpContext) {
    await auth.use('web').logout()

    return response.redirect().toRoute('auth.login.index')
  }
}
