import type { App } from 'vue'
import { plugin as VueTippy } from 'vue-tippy'
import 'tippy.js/dist/tippy.css' // optional for styling

export default {
  install: (app: App) => {
    app.use(
      VueTippy,
      // optional
      {
        directive: 'tippy', // => v-tippy
        component: 'tippy', // => <tippy/>
        componentSingleton: 'tippy-singleton', // => <tippy-singleton/>,
        defaultProps: {
          placement: 'top',
          allowHTML: true
        } // => Global default options * see all props
      }
    )
  }
}
