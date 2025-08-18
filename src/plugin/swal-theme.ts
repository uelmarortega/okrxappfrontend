import Swal from 'sweetalert2'
import { useThemeStore } from '@/stores/theme/theme'
import { computed } from 'vue'
import type { App } from 'vue'

export default {
  install: (app: App) => {
    const themeStore = useThemeStore()
    const isDark = computed(() => themeStore.theme === 'dark')

    const originalFire = Swal.fire.bind(Swal)

    Swal.fire = (options: any = {}, ...args: any[]) => {
      const theme = isDark.value ? 'dark' : 'light'

      // check if options is string
      if (typeof options === 'string') {
        return originalFire(options, ...args)
      }

      // Inject theme if not provided
      if (!options.theme) {
        options.theme = theme
      }

      // Apply dark mode background only
      if (theme === 'dark' && !options.background) {
        options.background = '#374151'
        options.color = '#9ca3af'
        options.customClass = {
          input: '!bg-black-700',
        }
      }


      // Apply default cancelButtonColor if needed
      if (options.showCancelButton && !options.cancelButtonColor) {
        options.cancelButtonColor = '#9ca3af'
      }
      
      // Apply default color to OK button for error toasts
      if (options.icon === 'error' && !options.confirmButtonColor) {
        options.confirmButtonColor = '#9ca3af'
      }

      return originalFire(options, ...args)
    }

    app.config.globalProperties.$swal = Swal
  }
}
