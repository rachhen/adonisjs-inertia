import { Head } from '@inertiajs/react'
import { LoginForm } from '~/components/auth/login-form'

function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Head title="Login" />
        <LoginForm />
      </div>
    </div>
  )
}

export default Page
