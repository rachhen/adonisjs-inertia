/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

const RegisterController = () => import('#controllers/auth/register_controller')
const LoginController = () => import('#controllers/auth/login_controller')
const DashboardController = () => import('#controllers/dashboard_controller')
const SessionController = () => import('#controllers/auth/session_controller')
import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'

router.get('/', async ({ inertia, auth }) => {
  await auth.check()

  return inertia.render('home')
})

router
  .group(() => {
    router.get('/dashboard', [DashboardController, 'index']).as('dashboard.index')

    router.delete('/logout', [SessionController, 'destroy']).as('auth.logout')
  })
  .middleware(middleware.auth())

router.get('/register', [RegisterController, 'index']).as('auth.register.index')
router.post('/register', [RegisterController, 'store']).as('auth.register.store')
router.get('/login', [LoginController, 'index']).as('auth.login.index')
router.post('/login', [LoginController, 'store']).as('auth.login.store')
