import Vapor from '@/lib/Vapor'


export default {
  install: (app: any) => {
    app.use(Vapor)
  }
}
