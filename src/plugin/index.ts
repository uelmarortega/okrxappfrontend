import axios from './axios'
import './bootstrap'
import fontawesome from './fontawesome'
import permission from './permission'
import perfectScrollbar from './perfect-scrollbar'
import broadcasting from './broadcasting'
import tippy from './tippy'
import vCalendar from 'v-calendar'
import vToast from 'vue-toast-notification'
import swalTheme from './swal-theme'
import sentry from './sentry'

export default {
  install: (app: any) => {
    app.use(axios)
    app.use(fontawesome)
    app.use(permission)
    app.use(perfectScrollbar)
    app.use(broadcasting)
    app.use(tippy)
    app.use(vCalendar)
    app.use(vToast)
    app.use(swalTheme)
    app.use(sentry)
  }
}
