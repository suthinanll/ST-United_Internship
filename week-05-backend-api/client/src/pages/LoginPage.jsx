import AuthForm from '@/components/AuthForm'
import { useAuth } from '@/context/AuthContext'

const FIELDS = [
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
]

export default function LoginPage() {
  const { login } = useAuth()
  return (
    <AuthForm
      title="Sign in"
      fields={FIELDS}
      submitLabel="Sign in"
      onSubmit={login}
      footer={{ text: 'New to TaskFlow?', link: 'Create an account', to: '/register' }}
    />
  )
}
