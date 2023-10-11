<template>
  <main
    class="custom-multipane position-relative"
    :class="isMinimized || forceMinimized ? 'minimized' : ''"
  >
    <div
      class="sidebar bg-white"
      :class="isSidebarHovered ? 'is-sidebar-hovered' : ''"
      :style="{ width: `${computedSidebarWidth}px` }"
    >
      <div
        class="sidebar-content-wrapper"
        @mouseover="handleSidebarHovered"
        @mouseleave="handleHoverLeave"
      >
        <div class="sidebar-items-container">
          <slot
            name="sidebar"
            v-bind="{ isMinimized: (isMinimized || forceMinimized) && !isSidebarHovered }"
          >
          </slot>
        </div>
      </div>
      <div class="resize-border border-r">
        <div class="invisible-thumb">
          <div class="border-line"></div>
        </div>
        <div class="btn-container">
          <button
            v-if="!forceMinimized"
            @click="minimize(!isMinimized)"
            @mouseover="handleSidebarToggleHover"
            @mouseleave="handleHoverLeave"
            class="toggle border bg-white rounded-full"
          >
            <Fa :icon="['fas', 'fa-angle-right']" v-if="isMinimized || forceMinimized" />
            <Fa :icon="['fas', 'fa-angle-left']" v-else />
          </button>
        </div>
      </div>
    </div>
    <div class="main-content" :style="{ left: `${computedMainContentWidth}px` }">
      <PerfectScrollbar class="h-full">
        <slot></slot>
      </PerfectScrollbar>
    </div>
  </main>
</template>
<script>
// npm dependencies
import Cookies from 'js-cookie'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

export default {
  components: {
    PerfectScrollbar
  },
  computed: {
    forceMinimized() {
      return this.$route.matched.some(
        ({ name }) =>
          name == 'huddle' || name == 'huddles.weekly_planner' || name == 'one_on_ones.detail'
      )
    },
    computedSidebarWidth() {
      return this.isMinimized || this.forceMinimized
        ? this.isSidebarHovered
          ? this.sidebarWidth < this.sidebarContainerWidth
            ? this.sidebarDefaultWidth
            : this.sidebarWidth
          : 60
        : this.sidebarWidth
    },
    computedMainContentWidth() {
      return this.isMinimized || this.forceMinimized ? 60 : this.sidebarWidth
    }
  },
  data: () => ({
    isResizing: false,
    mouseInitialXPosition: 0,
    invisibleThumb: null,
    sidebarDefaultWidth: 290,
    originalSidebarWidth: 290,
    sidebarContainerWidth: 290,
    triggerMinimize: false,
    sidebar: null,
    mainContent: null,

    isSidebarHovered: false,
    delayedHoverLeaveSetTimeout: null,
    delayedHoverSetTimeout: null,

    // retain in cookies
    isMinimized: false,
    sidebarWidth: 290
  }),
  methods: {
    handleDragStart(e) {
      e.stopPropagation()
      e.preventDefault()
      this.isResizing = true
      this.triggerMinimize = false

      this.mouseInitialXPosition = e.x
      this.originalSidebarWidth = this.sidebar.offsetWidth

      Object.assign(this.$el.querySelector('.sidebar').style, {
        transition: 'initial',
        'z-index': 'initial'
      })
      Object.assign(this.$el.querySelector('.main-content').style, {
        transition: 'initial',
        'z-index': 2
      })

      // jQuery(this.$el).find('.sidebar').css({ transition: 'initial', 'z-index': 'initial' })
      // jQuery(this.$el).find('.main-content').css({ transition: 'initial', 'z-index': 2 })
    },
    handleDragMove(e) {
      if (this.isResizing) {
        e.preventDefault()

        let x = e.x - this.mouseInitialXPosition

        x = this.originalSidebarWidth + x
        this.sidebarWidth = x

        if (x < this.sidebarContainerWidth) {
          this.triggerMinimize = true
        } else {
          this.triggerMinimize = false
        }
      }
    },
    handleDragEnd(e) {
      if (this.isResizing) {
        e.preventDefault()
        this.isResizing = false

        if (this.triggerMinimize || this.mouseInitialXPosition == e.x) {
          this.minimize(true)
        }

        Object.assign(this.$el.querySelector('.sidebar').style, {
          transition: '300ms ease all',
          'z-index': 2
        })
        Object.assign(this.$el.querySelector('.main-content').style, {
          transition: '300ms ease all',
          'z-index': 'initial'
        })

        // jQuery(this.$el).find('.sidebar').css({ transition: '300ms ease all', 'z-index': 2 })
        // jQuery(this.$el).find('.main-content').css({ transition: '300ms ease all', 'z-index': 'initial' })
        this.sidebarWidth = this.sidebar.offsetWidth
      }
    },
    minimize(bool) {
      this.isMinimized = bool

      if (!bool) {
        if (this.sidebarWidth < this.sidebarContainerWidth) {
          this.sidebarWidth = this.sidebarDefaultWidth
        }
      }
    },
    handleSidebarHovered() {
      if (this.isMinimized || this.forceMinimized) {
        clearTimeout(this.delayedHoverLeaveSetTimeout)
        clearTimeout(this.delayedHoverSetTimeout)
        this.delayedHoverSetTimeout = setTimeout(() => {
          this.isSidebarHovered = true
        }, 100)
      }
    },
    handleSidebarToggleHover() {
      if (this.isMinimized || this.forceMinimized) {
        if (this.isSidebarHovered) {
          clearTimeout(this.delayedHoverLeaveSetTimeout)
          clearTimeout(this.delayedHoverSetTimeout)
        }
      }
    },
    handleHoverLeave(immediate) {
      if (this.isMinimized || this.forceMinimized) {
        clearTimeout(this.delayedHoverSetTimeout)
        this.delayedHoverLeaveSetTimeout = setTimeout(
          () => {
            this.isSidebarHovered = false
          },
          immediate ? 0 : 500
        )
      }
    },
    fetchCookies() {
      this.isMinimized = parseFloat(Cookies.get('isMinimized')) == 1
      this.sidebarWidth = parseFloat(Cookies.get('sidebarWidth')) || this.sidebarWidth
    }
  },
  mounted() {
    this.sidebar = this.$el.querySelector('.sidebar')
    this.mainContent = this.$el.querySelector('.main-content')
    this.invisibleThumb = this.$el.getElementsByClassName('invisible-thumb')[0]
    this.invisibleThumb.addEventListener('mousedown', this.handleDragStart)
    this.invisibleThumb.addEventListener('touchstart', this.handleDragStart)
    this.invisibleThumb.addEventListener('touchmove', this.handleDragMove)
    document.addEventListener('mousemove', this.handleDragMove)
    document.addEventListener('mouseup', this.handleDragEnd)

    // get the width of the sidebar container
    this.sidebarContainerWidth = this.$el.querySelector('.sidebar-items-container').offsetWidth

    if (this.sidebarContainerWidth > this.sidebarDefaultWidth) {
      this.sidebarContainerWidth = this.sidebarDefaultWidth - 50
    }
    Object.assign(this.$el.querySelector('.sidebar-items-container').style, {
      width: '100%',
      'min-width': this.sidebarContainerWidth + 'px'
    })
    // jQuery(this.$el).find('.sidebar-items-container').css({ width: '100%', 'min-width': this.sidebarContainerWidth + 'px' })

    setTimeout(() => {
      Object.assign(this.$el.querySelector('.sidebar').style, { transition: '300ms ease all' })
      Object.assign(this.$el.querySelector('.main-content').style, { transition: '300ms ease all' })
      // jQuery(this.$el).find('.sidebar, .main-content').css({ transition: '300ms ease all' })
    }, 500)

    this.fetchCookies()
  },
  beforeDestroy() {
    this.invisibleThumb.removeEventListener('mousedown', this.handleDragStart)
    this.invisibleThumb.removeEventListener('touchstart', this.handleDragStart)
    this.invisibleThumb.removeEventListener('touchmove', this.handleDragMove)
    document.removeEventListener('mousemove', this.handleDragMove)
    document.removeEventListener('mouseup', this.handleDragEnd)
  },
  watch: {
    isMinimized: {
      handler: function () {
        Cookies.set('isMinimized', this.isMinimized ? 1 : -1, { expires: 365 })
      }
    },
    sidebarWidth: {
      handler: function () {
        Cookies.set('sidebarWidth', this.sidebarWidth, { expires: 365 })
      }
    },
    forceMinimized: {
      handler: function () {
        if (this.forceMinimized) {
          this.handleHoverLeave(true)
        }
      }
    }
  }
}
</script>
<style lang="scss" scoped>
$side-default-width: 290px;

.custom-multipane {
  .sidebar {
    position: absolute;
    height: 100%;
    left: 0px;
    width: $side-default-width;
    z-index: 2;

    .sidebar-items-container {
      transition: 300ms ease all;
      position: absolute;
      height: 100%;
      width: 100%;
      left: 0px;
      top: 0px;
    }

    .resize-border {
      position: absolute;
      right: 0px;
      height: 100%;
      top: 0px;
      z-index: 3;

      .invisible-thumb {
        position: absolute;
        height: 100%;
        left: 0px;
        width: 20px;
        cursor: e-resize;

        .border-line {
          height: 100%;
          opacity: 0;
          right: 0px;
          width: 2px;
          background: rgb(21 96 246 / var(--tw-bg-opacity));
          transition: 500ms ease all;
        }

        &:hover {
          .border-line {
            opacity: 1;
          }
        }
      }

      .btn-container {
        position: absolute;
        left: 50%;
        top: 40px;
        transform: translateX(-50%);
        opacity: 0;
        transition: 200ms ease all;

        .toggle {
          height: 25px;
          width: 25px;

          &:hover {
            background: rgb(21 96 246 / var(--tw-bg-opacity));
            color: white;
          }
        }
      }
    }

    &:hover {
      .btn-container {
        opacity: 1;
      }
    }
  }

  .main-content {
    position: absolute;
    height: 100%;
    right: 0px;
    left: $side-default-width;
    background: #f6f7f8;
  }

  &.minimized {
    .sidebar {
      z-index: 4 !important;

      .sidebar-content-wrapper {
        position: absolute;
        top: 0px;
        left: 0px;
        height: 100%;
        width: 100%;
        overflow: hidden;
      }

      .resize-border {
        .invisible-thumb {
          display: none;
        }

        .btn-container {
          opacity: 1;
        }
      }

      &.is-sidebar-hovered {
        .sidebar-content-wrapper {
          overflow: initial;
        }
      }
    }
  }
}
</style>
