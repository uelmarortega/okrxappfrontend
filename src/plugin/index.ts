import axios from './axios'
import './bootstrap'
import fontawesome from './fontawesome'

export default {
  install: (app: any) => {
    app.use(axios)
    app.use(fontawesome)
  }
}
