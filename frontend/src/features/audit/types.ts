export interface AuditLog {
  id: string
  user: string
  action: string
  entity: string
  entityId: string
  time: string
  ip: string
}
