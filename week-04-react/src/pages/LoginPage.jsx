import { useState } from 'react'
import FormField from '@/components/FormField'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

/** Screen and empty-field checks only. Real sign-in comes with the backend in Week 5. */
export default function LoginPage() {
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [checked, setChecked] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setChecked(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = {}
    if (!values.email.trim()) found.email = 'Email is required.'
    if (!values.password) found.password = 'Password is required.'
    setErrors(found)
    setChecked(Object.keys(found).length === 0)
  }

  const inputProps = (name) => ({
    id: name,
    name,
    type: name,
    value: values[name],
    onChange: handleChange,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto mt-8 grid max-w-md gap-5 rounded-3xl border bg-card p-8 shadow-sm"
    >
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <FormField id="email" label="Email" required error={errors.email}>
        <Input {...inputProps('email')} autoComplete="email" />
      </FormField>
      <FormField id="password" label="Password" required error={errors.password}>
        <Input {...inputProps('password')} autoComplete="current-password" />
      </FormField>
      {checked && (
        <p role="status" className="rounded-xl bg-accent px-4 py-3 text-sm text-accent-foreground">
          Sign-in is not available yet. You can use TaskFlow without an account for now.
        </p>
      )}
      <Button type="submit" size="lg">
        Sign in
      </Button>
    </form>
  )
}
