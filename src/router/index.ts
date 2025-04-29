import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes'
// @ts-ignore
import NProgress from 'nprogress'
import type { App } from 'vue'
import PerfectScrollbar from 'perfect-scrollbar'

const router = createRouter({
  scrollBehavior,
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Vue instance
let App: {
  _container: {
    _vnode: { component: { ctx: { setLayout: (arg0: any) => void; nextTick: () => any } } }
  }
}

// The middleware for every page of the application.
const globalMiddleware = ['check-auth']

// The layout components
let components: any[] = []

router.beforeEach(beforeEach)
router.afterEach(afterEach)

/**
 * Global router guard
 *
 * @param {Route} to
 * @param {Route} from
 * @param {Function} next
 */
async function beforeEach(to: { matched: any[]; meta: { layout: string; middleware: string[] } }, from: any) {
  // Start the loading bar.
  NProgress.start()

  // Skip layout and middleware for landing page
  if (to.meta?.layout === 'none') {
    return
  }

  try {
    components = await resolveComponents(
      to.matched.map((i: { components: { default: any } }) => i.components.default)
    )
    components = components.map((i) => i.default || i)
  } catch (error: any) {
    console.error(error)
    console.error('failed to load page. might be outdated cache')
    if (/^Loading( CSS)? chunk (\d)+ failed\./.test(error.message)) {
      window.location.reload()
      return
    }
  }

  // Get the middleware for all the matched components
  const middleware = getMiddleware(components)

  // Load async data for all the matched components.
  await asyncData(components)

  // Call each middleware.
  const args = await callMiddleware(middleware, to, from)

  if (args) {
    return args
  }
}

/**
 * Fetch data before loading the page
 *
 * @param {Array} components
 * @return {Promise<void>}
 */
async function asyncData(components: any[]) {
  components.map(async (component: { asyncData: () => any; data: () => any; layout: string }) => {
    if (!component.asyncData) {
      return false
    }

    const data_fn = component.data

    try {
      const async_data = await component.asyncData()

      component.data = () => ({
        ...(data_fn ? data_fn() : {}),
        ...async_data
      })
    } catch (e) {
      component.layout = 'error'
      console.error('Failed to load asyncData', e)
    }
  })
}

/**
 * @param  {String|Function} middleware
 * @return {Object}
 */
function parseMiddleware(middleware: { split: (arg0: string) => [any, any] }) {
  if (typeof middleware === 'function') {
    return { middleware }
  }

  const [name, params] = middleware.split(':')

  return { middleware: name, params }
}

/**
 * Resolve async components.
 *
 * @param  {Array} components
 * @return {Array}
 */
function resolveComponents(components: any[]) {
  return Promise.all(
    components.map((component: () => any) => {
      return typeof component === 'function' ? component() : component
    })
  )
}

/**
 * Set Layout
 *
 * @param {Component}
 */
async function setLayout(layout: string) {
  App._container._vnode.component.ctx.setLayout(layout)
}

/**
 * Merge the the global middleware with the components middleware.
 *
 * @param  {Array} components
 * @return {Array}
 */
function getMiddleware(components: any[]) {
  const middleware = [...globalMiddleware]

  components
    .filter((c: { middleware: any }) => c.middleware)
    .forEach((component: { middleware: string }) => {
      if (Array.isArray(component.middleware)) {
        middleware.push(...component.middleware)
      } else if (middleware.find((i) => i == component.middleware) == null) {
        middleware.push(component.middleware)
      }
    })

  return middleware
}

/**
 * Call each middleware.
 *
 * @param {Array} middleware
 * @param {Route} to
 * @param {Route} from
 * @param {Function} next
 */
function callMiddleware(middleware: any[], to: any, from: any) {
  return new Promise((resolve) => {
    const stack = middleware.reverse()

    const _next = async (args: unknown) => {
      // Stop if "_next" was called with an argument or the stack is empty.
      if (args || stack.length === 0) {
        if (args) {
          NProgress.done()
        }

        resolve(args)
      } else {
        const { middleware, params } = parseMiddleware(stack.pop())

        const route_middlewares = await getRouteMiddlewares()

        if (typeof middleware === 'function') {
          middleware(to, from, _next, params)
        } else if (route_middlewares[middleware]) {
          // @ts-ignore
          route_middlewares[middleware](to, from, _next, params)
        } else {
          throw Error(`Undefined middleware [${middleware}]`)
        }
      }
    }

    // @ts-ignore
    _next()
  })
}

/**
 * Resolve Middlewares
 *
 */
async function getRouteMiddlewares() {
  const modules = import.meta.glob('@/middlewares/*.ts')
  const files: never[] = []

  for (const key in modules) {
    const file = await modules[key]()

    // @ts-ignore
    files[key.replace(/^.*[\\/]|(\.ts$)/g, '')] = file.default
  }

  return files
}

/**
 * Global after hook.
 */
async function afterEach(to: { meta: { layout: string } }) {
  // Skip layout setting for landing page
  if (to.meta?.layout === 'none') {
    NProgress.done()
    return
  }

  await setLayout(components[0]?.layout || '')
  await App._container._vnode.component.ctx.nextTick()
  NProgress.done()
}

/**
 * Scroll Behavior
 *
 * @link https://router.vuejs.org/en/advanced/scroll-behavior.html
 *
 * @param  {Route} to
 * @param  {Route} from
 * @param  {Object|undefined} savedPosition
 * @return {Object}
 */
function scrollBehavior(to: any, from: any, savedPosition: any) {
  if (savedPosition) {
    return savedPosition
  }

  if (to.hash) {
    return { selector: to.hash }
  }

  const [match] = to.matched
    .filter((i: { instances: { default: any } }) => i.instances.default)
    .slice(-1)
  const component = match?.components?.default

  if (component && component.scrollToTop === false) {
    return {}
  }

  try {
    match.instances.default.$el.closest('.ps').scrollTop = 0
    const ps = new PerfectScrollbar(match.instances.default.$el.closest('.ps'))
    ps.update()
  } catch (err) {
    console.log(err)
  }

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ left: 0, top: 0 })
    }, 190)
  })
}

export default {
  async install(app: any) {
    router.install(app)
    App = app
  },
  router
}
