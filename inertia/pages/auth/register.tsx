import { Head } from '@inertiajs/react'
import { SignupForm } from '~/components/auth/register-form'

function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Head title="Register" />
        <SignupForm />
      </div>
    </div>
  )
}

export default Page
