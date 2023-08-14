import { createRouter, createWebHistory } from 'vue-router';
import routes from './routes';
import NProgress from "nprogress";
import type { App } from '@vue/runtime-core';

const router = createRouter({
  scrollBehavior,
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// Vue instance
var App: { _container: { _vnode: { component: { ctx: { setLayout: (arg0: any) => void; nextTick: () => any; }; }; }; }; };

// The middleware for every page of the application.
const globalMiddleware = ["check-auth"];

// The layout components
let components: any[] = [];
const defaultLayout = "default";

router.beforeEach(beforeEach);
router.afterEach(afterEach);

/**
 * Global router guard
 *
 * @param {Route} to
 * @param {Route} from
 * @param {Function} next
 */
async function beforeEach(to: { matched: any[]; }, from: any) {

  // Start the loading bar.
  NProgress.start();

  try {
    components = await resolveComponents(
      to.matched.map((i: { components: { default: any; }; }) => i.components.default)
    );
    components = components.map((i) => i.default || i);
  } catch (error) {
    console.error(error);
    if (/^Loading( CSS)? chunk (\d)+ failed\./.test(error.message)) {
      window.location.reload(true);
      return;
    }
  }

  // Get the middleware for all the matched components
  const middleware = getMiddleware(components);

  // Load async data for all the matched components.
  await asyncData(components);

  // Call each middleware.
  var args = await callMiddleware(middleware, to, from);

  if (args) {
    return args;
  } else {
    //
  }
}

/**
 * Fetch data before loading the page
 *
 * @param {Array} components
 * @return {Promise<void>}
 */
async function asyncData(components: any[]) {
  components.map(async (component: { asyncData: () => any; data: () => any; layout: string; }) => {
    if (!component.asyncData) {
      return false;
    }

    const data_fn = component.data;

    try {
      const async_data = await component.asyncData();

      component.data = () => ({
        ...(data_fn ? data_fn() : {}),
        ...async_data,
      });
    } catch (e) {
      component.layout = "error";
      console.error("Failed to load asyncData", e);
    }
  });
}

/**
 * @param  {String|Function} middleware
 * @return {Object}
 */
function parseMiddleware(middleware: { split: (arg0: string) => [any, any]; }) {
  if (typeof middleware === "function") {
    return { middleware };
  }

  const [name, params] = middleware.split(":");

  return { middleware: name, params };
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
      return typeof component === "function" ? component() : component;
    })
  );
}

/**
 * Set Layout
 *
 * @param {Component}
 */
async function setLayout(layout: string) {
  App._container._vnode.component.ctx.setLayout(layout);
}

/**
 * Merge the the global middleware with the components middleware.
 *
 * @param  {Array} components
 * @return {Array}
 */
function getMiddleware(components: any[]) {
  const middleware = [...globalMiddleware];

  components
    .filter((c: { middleware: any; }) => c.middleware)
    .forEach((component: { middleware: string; }) => {
      if (Array.isArray(component.middleware)) {
        middleware.push(...component.middleware);
      } else if (middleware.find((i) => i == component.middleware) == null) {
        middleware.push(component.middleware);
      }
    });

  return middleware;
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
  return new Promise((resolve, reject) => {
    const stack = middleware.reverse();

    const _next = async (args: unknown) => {
      // Stop if "_next" was called with an argument or the stack is empty.
      if (args || stack.length === 0) {
        if (args) {
          NProgress.done();
        }

        resolve(args);
      } else {
        const { middleware, params } = parseMiddleware(stack.pop());

        var route_middlewares = await getRouteMiddlewares();

        if (typeof middleware === "function") {
          middleware(to, from, _next, params);
        } else if (route_middlewares[middleware]) {
          route_middlewares[middleware](to, from, _next, params);
        } else {
          throw Error(`Undefined middleware [${middleware}]`);
        }
      }
    };

    _next();
  });
}

/**
 * Resolve Middlewares
 *
 */
async function getRouteMiddlewares() {
  const modules = import.meta.glob("@/middlewares/*.js");
  var files: never[] = [];

  for (const key in modules) {
    var file = await modules[key]();

    files[key.replace(/^.*[\\\/]|(\.js$)/g, "")] = file.default;
  }

  return files;
}

/**
 * Global after hook.
 *
 * @param {Route} to
 * @param {Route} from
 * @param {Function} next
 */
async function afterEach(to: any, from: any, next: any) {
  await setLayout(components[0]?.layout || "");

  await App._container._vnode.component.ctx.nextTick();

  NProgress.done();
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
function scrollBehavior(to: { hash: any; matched: { filter: (arg0: (i: any) => any) => { (): any; new(): any; slice: { (arg0: number): [any]; new(): any; }; }; }; }, from: any, savedPosition: any) {
  if (savedPosition) {
    return savedPosition;
  }

  if (to.hash) {
    return { selector: to.hash };
  }

  const [match] = to.matched.filter((i: { instances: { default: any; }; }) => i.instances.default).slice(-1);
  const component = match?.components?.default;

  if (component && component.scrollToTop === false) {
    return {};
  }

  try {
    match.instances.default.$el.closest(".ps").scrollTop = 0;
  } catch (err) {
    // console.log(err)
  }

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ left: 0, top: 0 });
    }, 190);
  });
}

export default {
  async install(app: any) {
    router.install(app);
    App = app;
  },
  router,
};