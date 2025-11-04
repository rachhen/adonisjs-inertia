import type { LoginInput } from '#validators/auth'
import { Link, useForm } from '@inertiajs/react'
import { Loader2 } from 'lucide-react'

import { Button } from '~/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '~/components/ui/field'
import { Input } from '~/components/ui/input'
import { Alert, AlertTitle } from '../ui/alert'

export function LoginForm({ ...props }: React.ComponentProps<typeof Card>) {
  const { data, setData, post, processing, errors } = useForm<
    LoginInput & { E_INVALID_CREDENTIALS?: string }
  >({
    email: '',
    password: '',
  })

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    post('/login', {})
  }

  console.log(errors)

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>Enter your information below to create your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit}>
          <FieldGroup>
            <Field aria-invalid={!!errors.email}>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                aria-invalid={!!errors.email}
                value={data.email}
                onChange={(e) => setData('email', e.target.value)}
              />
              {errors.email && <FieldError errors={[{ message: errors.email }]} />}
            </Field>
            <Field aria-invalid={!!errors.password}>
              <div className="flex items-center">
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                value={data.password}
                aria-invalid={!!errors.password}
                onChange={(e) => setData('password', e.target.value)}
              />
              {errors.password && <FieldError errors={[{ message: errors.password }]} />}
            </Field>
            {errors.E_INVALID_CREDENTIALS && (
              <Alert variant="destructive">
                <AlertTitle>{errors.E_INVALID_CREDENTIALS}</AlertTitle>
              </Alert>
            )}
            <FieldGroup>
              <Field>
                <Button type="submit" disabled={processing}>
                  {processing && <Loader2 className="animate-spin" />}
                  Login
                </Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <Link href="/register">Sign up</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
