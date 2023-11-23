import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'
import usePermission from '@/composables/usePermission'
import useModule from '@/composables/utils/useModule'
import { createVNode, render, type VNode } from 'vue'

export default {
  install: (app: any) => {
    app.directive('permission', (el: any, binding: any, vnode: VNode) => {
      const permission_string = binding.value
      let has_permission = false

      /**
       * If binding has an argument of a module name, then check if the user has permission to access the module instance
       */
      if (binding.arg && binding.value?.id) {
        has_permission = useModule().checkModuleAccess({
          module_type: binding.arg,
          module_id: Number(binding.value.id),
          and_permission: binding.value?.and,
          or_permission: binding.value?.or
        })
      } else {
        has_permission = usePermission().hasPermission(permission_string)
      }
      
      if (has_permission) {
        if (vnode.el) {
          vnode.el.hidden = false
        }
      } else if(vnode.el) {
        // vnode.el.hidden = true
        if (vnode.props?.possiblyRenderUnableToAccessPage !== undefined) {
          const vNode = createVNode(UnableToAccessPage)
          render(vNode, vnode.el.parentNode as Element)
        } else {
          vnode.el.hidden = true
        }
      }
    })
    app.directive('admin', (el: any, binding: { value: string }, vnode: VNode) => {
      if (usePermission().isAdmin()) {
        if (vnode.el) {
          vnode.el.hidden = false
        }
      } else if(vnode.el) {
        // vnode.el.hidden = true
        if (vnode.props?.possiblyRenderUnableToAccessPage !== undefined) {
          const vNode = createVNode(UnableToAccessPage)
          vnode.el.innerHTML = ''
          render(vNode, vnode.el as Element)
        } else {
          vnode.el.innerHTML = ''
        }
      }
    })
  }
}
