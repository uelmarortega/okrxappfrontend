import { authStore } from '@/stores/auth'

export default function usePermission() {
  function hasPermission(permission_string: string): boolean {
    /**
     * If the user a role of Super-Admin, then he has access to all permissions
     */
    if (
      authStore().roles.find(
        (i: { name: string; is_system_generated: boolean }) =>
          (i.name === 'Super Admin' || i.name == 'Admin') && i.is_system_generated
      )
    )
      return true

    /**
     * permission_string string can be a single permission or a group of permissions
      each permission is separated by a comma (,)
      if it is a combination of permissions, they are separated by a pipe (|) where in the pipe signifies an OR
      split the permission string by pipe (|) to get the groups of permissions
    */
    const permission_groups = permission_string.split('|')
    // create a boolean is granted permission
    let is_granted = false
    // loop through each group of permissions
    permission_groups.find((permission_group: any) => {
      // split the group of permissions by comma (,) to get the individual permissions
      const permissions = permission_group.split(',')
      // since a comma (,) signifies an AND, we set the is_granted to false if there is a missing permission
      let _is_granted = true

      const missing_permission = permissions.find((permission: any) => {
        // check if user has permission
        let has_permission = false
        authStore().roles.find((role: any) => {
          if (role.permissions.find((i: any) => i.name == permission)) {
            has_permission = true
            return true
          }
        })

        return !has_permission
      })

      if (missing_permission) {
        _is_granted = false
      }

      if (_is_granted) {
        is_granted = true
        return true
      }
    })

    return is_granted
  }

  function isAdmin() {
    return authStore().roles.find(
      (i: { name: string; is_system_generated: boolean }) =>
        (i.name === 'Super Admin' || i.name == 'Admin') && i.is_system_generated
    )
  }

  return {
    hasPermission,
    isAdmin
  }
}
