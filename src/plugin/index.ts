import axios from './axios'
import './bootstrap'
import fontawesome from './fontawesome'
import permission from './permission'
import perfectScrollbar from './perfect-scrollbar'

export default {
  install: (app: any) => {
    app.use(axios)
    app.use(fontawesome)
    app.use(permission)
    app.use(perfectScrollbar)
  }
}
