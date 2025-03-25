<template>
  <RouterLink
    v-slot="{ href, isActive, navigate }"
    :to="{ name: 'win_win_reports' }"
    class="flex w-full text-left leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out"
  >
    <div
      @mouseover="hovered = true"
      @mouseleave="hovered = false"
      class="has-sublinks rounded"
      :class="{ 'bg-light': isActive && !isMinimized }"
    >
      <a
        :href="href"
        @click="navigate"
        :class="{ 'router-link-active': isActive }"
        class="sidebar-link flex items-center rounded mb-[5px]"
      >
        <div class="p-[10px] w-43 image rounded">
          <WinWinIcon :class="isActive ? (isMinimized ? 'white' : 'primary') : 'gray-dark'" />
        </div>

        <div class="p-[10px] pl-[15px] link-label">WIN:WIN Agreements</div>

        <div class="ml-auto">
          <Fa :icon="['fal', 'fa-chevron-down']" class="mr-2 collapse-indicator" />
        </div>
      </a>

      <div v-if="(isActive || hovered) && !isMinimized">
        <ul class="sub-links">
          <li>
            <RouterLink
              v-slot="{ href, isActive, navigate }"
              :to="{ name: 'win_win_reports.list' }"
            >
              <a
                :href="href"
                @click="navigate"
                :class="{ 'router-link-active': isActive }"
                class="sub-link"
              >
                Reports
              </a>
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// common components
import WinWinIcon from '@/components/atomic-design/molecules/icons/sidebar/win-win.vue'

defineProps({
  isMinimized: Boolean
})

const hovered = ref(false)
</script>

<style lang="scss" scoped>
.has-sublinks {
  margin-bottom: 5px;
  overflow: hidden;

  .sub-links {
    list-style: none;
    position: relative;
    margin-left: 50px;
    padding-left: 10px;
    margin-bottom: 0px;
    &::before {
      content: '';
      position: absolute;
      left: 0px;
      top: 0px;
      height: 100%;
      width: 1px;
      background: #e3e3e3;
    }
    .sub-link {
      display: block;
      padding: 5px 10px;
      color: #0b153e;
      position: relative;

      &.router-link-active,
      &:hover {
        color: #4D11F6;

        &::before {
          content: '';
          position: absolute;
          left: -10px;
          height: 100%;
          background: #4D11F6;
          width: 2px;
          top: 0px;
        }
      }
    }
  }

  .collapse-indicator {
    transition: 300ms ease all;
  }

  .router-link-active {
    .collapse-indicator {
      transform: rotate(180deg) translateY(5px);
    }
  }

  &:hover {
    background: #f3f4f7;
    .collapse-indicator {
      transform: rotate(180deg) translateY(5px);
    }
  }
}
</style>
