import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import FormField from '@/components/FormField'
import { ActionError } from '@/components/PageStates'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

/**
 * The form shared by Sign in and Register.
 * `fields` is a list of { name, label, type, autoComplete }. All of them are required.
 */
export default function AuthForm({ title, fields, submitLabel, onSubmit, footer }) {
  const { state } = useLocation()
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((field) => [field.name, ''])),
  )
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [sending, setSending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (sending) return
    setFormError('')

    const missing = fields.filter(({ name }) => !values[name].trim())
    setErrors(Object.fromEntries(missing.map(({ name, label }) => [name, `${label} is required.`])))
    if (missing.length > 0) return

    setSending(true)
    try {
      await onSubmit(values) // the page changes by itself once the user is signed in
    } catch (err) {
      setErrors(err.fields)
      if (Object.keys(err.fields).length === 0) setFormError(err.message)
      setSending(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto mt-8 grid max-w-md gap-5 rounded-3xl border bg-card p-8 shadow-sm"
    >
      <h1 className="text-2xl font-semibold">{title}</h1>
      {fields.map(({ name, label, type, autoComplete }) => (
        <FormField key={name} id={name} label={label} required error={errors[name]}>
          <Input
            id={name}
            type={type}
            autoComplete={autoComplete}
            value={values[name]}
            onChange={(event) =>
              setValues((current) => ({ ...current, [name]: event.target.value }))
            }
            aria-invalid={Boolean(errors[name])}
            aria-describedby={errors[name] ? `${name}-error` : undefined}
          />
        </FormField>
      ))}
      {formError && <ActionError>{formError}</ActionError>}
      <Button type="submit" size="lg" disabled={sending}>
        {sending ? 'Please wait...' : submitLabel}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        {footer.text}{' '}
        <Link to={footer.to} state={state} className="font-medium text-primary hover:underline">
          {footer.link}
        </Link>
      </p>
    </form>
  )
}
