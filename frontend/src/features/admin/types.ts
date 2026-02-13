export type Role = 'Admin' | 'Manager' | 'Front Desk' | 'Cashier' | 'Outlet Staff' 
export type UserStatus = 'Active' | 'Inactive'

export interface User {
    id: string
    name: string
    username: string
    role: Role
    status: UserStatus
    lastLogin: string
}