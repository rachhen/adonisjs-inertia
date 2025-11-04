import { useForm } from '@inertiajs/react'
import { Loader2 } from 'lucide-react'
import type { RegisterInput } from '../../../app/validators/auth'

import { Button } from '~/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '~/components/ui/field'
import { Input } from '~/components/ui/input'

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  const { data, setData, post, processing, errors } = useForm<RegisterInput>({
    name: '',
    email: '',
    password: '',
  })

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    post('/register')
  }

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>Enter your information below to create your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit}>
          <FieldGroup>
            <Field aria-invalid={!!errors.name}>
              <FieldLabel htmlFor="name">Full Name</FieldLabel>
              <Input
                id="name"
                type="text"
                value={data.name}
                aria-invalid={!!errors.name}
                onChange={(e) => setData('name', e.target.value)}
              />
              {errors.name && <FieldError errors={[{ message: errors.name }]} />}
            </Field>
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
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input
                id="password"
                type="password"
                value={data.password}
                aria-invalid={!!errors.password}
                onChange={(e) => setData('password', e.target.value)}
              />
              {errors.password && <FieldError errors={[{ message: errors.password }]} />}
            </Field>
            <FieldGroup>
              <Field>
                <Button type="submit" disabled={processing}>
                  {processing && <Loader2 className="animate-spin" />}
                  Create Account
                </Button>
                <FieldDescription className="px-6 text-center">
                  Already have an account? <a href="/login">Sign in</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
