import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export interface EntgraRoleMatrixRole {
  id: string;
  label: string;
}

export interface EntgraRoleMatrixPermission {
  id: string;
  label: string;
}

export interface EntgraRoleMatrixProps extends EntgraPassthroughProps {
  permissions: EntgraRoleMatrixPermission[];
  roles: EntgraRoleMatrixRole[];
  /** `grants[permissionId][roleId] === true` grants; missing/false denies. */
  grants: Record<string, Record<string, boolean>>;
  /** Fires when a cell is clicked — flip `grants[permissionId][roleId]` in your own state. */
  onToggle?: (permissionId: string, roleId: string) => void;
  /** @default 'Permission' */
  permissionColumnLabel?: string;
  /** Disables the whole grid (view-only). @default false */
  readOnly?: boolean;
}
