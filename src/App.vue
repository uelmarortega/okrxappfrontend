<script>
import { shallowRef } from 'vue'
import { timerStore } from '@/stores/timer';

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
  <component markRaw :is="layout" v-if="layout" />
</template>
