import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'
import usePermission from '@/composables/usePermission'
import { createVNode, render, type VNode } from 'vue'

export default {
  install: (app: any) => {
    app.directive('permission', (el: any, binding: any, vnode: VNode) => {
      const permission =
        typeof binding.value === 'boolean'
          ? binding.value
          : usePermission().hasPermission(binding.value)
      const unable_to_access_page_el = document.getElementById('unable-to-access-page')
      if (unable_to_access_page_el) {
        unable_to_access_page_el.remove()
      }

      if (permission || vnode.props?.isOwn) {
        if (vnode.el) {
          vnode.el.hidden = false
        }
      } else if (vnode.el) {
        // vnode.el.hidden = true
        if (vnode.props?.possiblyRenderUnableToAccessPage !== undefined) {
          const vNode = createVNode(UnableToAccessPage)
          vnode.el.hidden = true
          setTimeout(() => {
            if (vnode.el) {
              render(vNode, vnode.el.parentNode as Element)
            }
          }, 100)
        } else {
          vnode.el.hidden = true
        }
      }
    })
    app.directive('admin', (el: any, binding: { value: any }, vnode: VNode) => {
      if ((Object.prototype.hasOwnProperty.call(binding, 'value')) && binding.value === false) {
        return
      }

      if (usePermission().isAdmin()) {
        if (vnode.el) {
          vnode.el.hidden = false
        }
      } else if (vnode.el) {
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
