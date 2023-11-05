import usePermission from '@/composables/usePermission'

export default {
  install: (app: any) => {
    app.directive(
      'permission',
      (el: any, binding: { value: string }, vnode: { el: { hidden: boolean } }) => {
        const permission_string = binding.value

        if (usePermission().hasPermission(permission_string)) {
          vnode.el.hidden = false
        } else {
          vnode.el.hidden = true
        }
      }
    )
  }
}
