import './login.css'
import BrandPanel from './BrandPanel'
import LoginCard from './LoginCard'
import type { AuthUser } from './types'

interface LoginPageProps {
  onLogin?:(user: AuthUser) => void

}
export default function LoginPage({ onLogin }: LoginPageProps) {
  return (
    <div className="page">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-orb orb-3" />

      <div className="app-shell">
        <BrandPanel />
        <LoginCard onLogin={onLogin}/>
      </div>
    </div>
  )
}
