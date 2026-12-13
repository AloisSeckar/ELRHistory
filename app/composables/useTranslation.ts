type AdminAction = 'ADD' | 'EDIT' | 'SELECT'

const adminActionKeys: Record<AdminAction, string> = {
  ADD: 'admin.add',
  EDIT: 'admin.edit',
  SELECT: 'admin.select',
}

export function useTAdmin(action: AdminAction, key: string): string {
  return `${useT(adminActionKeys[action])} ${useT(`admin.${key}`)}`
}
