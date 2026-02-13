export interface LoginFormValues {
  identity:string
  password:string
  remember:boolean
}

export type Tone = 'success' | 'warning' | 'info' | 'danger' | 'neutral' 

export interface StatItem {
  label: string
  value: string
  tone?: Tone
  meta?: string
}

export interface QuickAction {
  label: string
  description: string
}

export interface MiniFolio {
  guest: string
  room: string
  balance: string
  status: string
}

export interface AuthUser {
  name: string
  email: string 
  role: string
}



