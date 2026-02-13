import { useState } from 'react'
import { Admin } from './loginConfig'
import type { LoginFormValues, AuthUser } from './types'

interface LoginCardProps {
  onLogin?: (user: AuthUser) => void
}

const initialValues: LoginFormValues = {
  identity: '',
  password: '',
  remember: true,
}

function validate(values: LoginFormValues) {
  if (!values.identity.trim() || !values.password.trim()) {
    return 'Please enter your username and password.'
  }
  return ''
}

export default function LoginCard({ onLogin }: LoginCardProps) {
  const [values, setValues] = useState<LoginFormValues>(initialValues)
  const [error, setError] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const updateField = <K extends keyof LoginFormValues>(
    key: K,
    value: LoginFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoggedIn(false)

    const nextError = validate(values)
    if (nextError) {
      setError(nextError)
      return
    }

    const identity = values.identity.trim().toLowerCase()
    const password = values.password.trim()

    if (identity === Admin.email && password === Admin.password) {
      setError('')
      setIsLoggedIn(true)
      onLogin?.({
        name: Admin.name,
        email: Admin.email,
        role: Admin.role,
      })
      return
    }

    setError('Invalid credentials.')
  }

  return (
    <section className="card">
      <div className="card-header">
        <h2>Staff Login</h2>
        <p>Sign in to access Front Desk and Outlet tools.</p>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Email or Username</span>
          <input
            type="text"
            placeholder="admin@asenter.com"
            value={values.identity}
            onChange={(event) => updateField('identity', event.target.value)}
            autoComplete="username"
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            placeholder="••••••••"
            value={values.password}
            onChange={(event) => updateField('password', event.target.value)}
            autoComplete="current-password"
          />
        </label>

        <div className="row">
          <label className="checkbox">
            <input
              type="checkbox"
              checked={values.remember}
              onChange={(event) => updateField('remember', event.target.checked)}
            />
            Remember me
          </label>

          <button type="button" className="link-button">
            Forgot password?
          </button>
        </div>

        <div className={`error ${error ? 'is-visible' : ''}`} role="alert">
          {error || ' '}
        </div>

        <button className="primary" type="submit">
          Sign In
        </button>

        {isLoggedIn && (
          <div className="success" aria-live="polite">
            Login successful (demo).
          </div>
        )}
      </form>
    </section>
  )
}
