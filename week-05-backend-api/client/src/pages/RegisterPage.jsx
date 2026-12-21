import AuthForm from '@/components/AuthForm'
import { useAuth } from '@/context/AuthContext'

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password' },
]

export default function RegisterPage() {
  const { register } = useAuth()
  return (
    <AuthForm
      title="Create an account"
      fields={FIELDS}
      submitLabel="Create account"
      onSubmit={register}
      footer={{ text: 'Already have an account?', link: 'Sign in', to: '/login' }}
    />
  )
}
