<script>
!(function (t, e, a, n) {
  function o() {
    if (!e.getElementById(a)) {
      var t = e.getElementsByTagName(n)[0],
        o = e.createElement(n)
        ; (o.type = 'text/javascript'),
          (o.async = !0),
          (o.src = 'https://cdn.prodcamp.com/js/prdcmp-sdk.js'),
          t.parentNode.insertBefore(o, t)
    }
  }
  if ('function' != typeof t.ProdCamp) {
    var c = function () {
      c.args.push(arguments)
    }
      ; (c.p = import.meta.env.VITE_PRODCAMP_ID ?? 'PANUCIFOP'),
        (c.args = []),
        (c.t = t.ProdCampSettings && t.ProdCampSettings.token),
        (c.f = true),
        (t.ProdCamp = c),
        'complete' === e.readyState
          ? o()
          : t.attachEvent
            ? t.attachEvent('onload', o)
            : t.addEventListener('load', o, !1)
  }
})(window, document, 'prodcamp-js', 'script')

import { shallowRef } from 'vue'
import { timerStore } from '@/stores/timer'

var layouts = {}

export default {
  name: 'app',
  data: () => ({
    layout: null,
    defaultLayout: 'default',
    layouts: {}
  }),
  methods: {
    /**
     * Set the application layout
     *
     * @params {component} layout
     */
    setLayout(layout) {
      this.layout = shallowRef(layouts[layout || this.defaultLayout])
    },
    nextTick() {
      return new Promise((resolve) => {
        this.$nextTick().then(() => {
          resolve()
        })
      })
    },
    /** Resolve layouts
     *
     * @return {Array}
     */
    async resolveLayouts() {
      layouts = {}
      const modules = import.meta.glob('@/layouts/*.vue')
      for (const key in modules) {
        var file = await modules[key]()

        layouts[key.replace(/^.*[\\/]|(\.vue$)/g, '')] = file.default
      }
    }
  },
  beforeMount() {
    this.resolveLayouts()
    timerStore().initiateTimer()
  }
}
</script>

<template>
  <router-view v-if="$route.meta?.layout === 'landing-page'" />
  <component markRaw :is="layout" v-else-if="layout" />
</template>
