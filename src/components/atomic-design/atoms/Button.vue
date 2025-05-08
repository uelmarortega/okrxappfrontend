<template>
  <router-link v-if="to" :to="to" v-slot="{ isActive, href, navigate, route }">
    <a class="inline-block" v-bind="$attrs"
      :class="variantClass + ' ' + sizeClass + ' ' + (isActive ? activeClass : '')">
      <slot :isActive="isActive" :href="href" :navigate="navigate" :route="route"></slot>
    </a>
  </router-link>
  <button v-bind="$attrs" v-else type="button" :class="variantClass + ' ' + sizeClass">
    <slot></slot>
  </button>
</template>
<script setup lang="ts">
import { computed, type PropType } from 'vue'
import type { RouteLocationRaw } from 'vue-router';

const props = defineProps({
  variant: {
    type: String as PropType<'primary' | 'secondary' | 'danger' | 'warning' | 'success' | 'light' | 'transparent'>,
    default: 'primary'
  },
  size: {
    type: String as PropType<'sm' | 'md' | 'lg'>,
    default: 'md'
  },
  outlined: {
    type: Boolean
  },
  to: {
    type: Object as PropType<RouteLocationRaw>,
  },
  activeClass: {
    type: String,
    default: ''
  },
})

defineOptions({
  inheritAttrs: false
})

// computed
const variantClass = computed(() => {
  if (!props.outlined) {
    switch (props.variant) {
      case 'primary':
        return 'text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 rounded dark:bg-blue-600 dark:hover:bg-blue-500 focus:outline-none dark:focus:ring-blue-600 disabled:bg-blue-300'
      case 'danger':
        return 'text-white bg-red-500 hover:bg-red-600 focus:ring-4 focus:ring-red-200 rounded dark:bg-red-600 dark:hover:bg-red-500 focus:outline-none dark:focus:ring-red-600 disabled:bg-red-300'
      case 'warning':
        return 'text-white bg-yellow-500 hover:bg-yellow-600 focus:ring-4 focus:ring-yellow-200 rounded dark:bg-yellow-600 dark:hover:bg-yellow-500 focus:outline-none dark:focus:ring-yellow-600 disabled:bg-yellow-300'
      case 'secondary':
        return 'text-white bg-gray-500 hover:bg-gray-600 focus:ring-4 focus:ring-gray-200 rounded dark:bg-gray-600 dark:hover:bg-gray-500 focus:outline-none dark:focus:ring-gray-600 disabled:bg-gray-300'
      case 'success':
        return 'text-white bg-success hover:bg-green-600 focus:ring-4 focus:ring-green-200 rounded dark:bg-green-600 dark:hover:bg-green-500 focus:outline-none dark:focus:ring-green-600 disabled:bg-green-300'
      case 'light':
        return 'text-gray-800 border border-gray-200 bg-light hover:bg-gray-200 focus:ring-4 focus:ring-gray-200 rounded dark:bg-gray-600 dark:hover:bg-gray-500 focus:outline-none dark:focus:ring-gray-600'
      case 'transparent':
        return 'text-gray-800 border border-gray-200 bg-transparent hover:bg-gray-200 focus:ring-4 focus:ring-gray-200 rounded dark:bg-gray-600 dark:hover:bg-gray-500 focus:outline-none dark:focus:ring-gray-600'
    }
  } else {
    switch (props.variant) {
      case 'primary':
        return 'border text-indigo-600 border-blue-600 hover:text-white hover:bg-blue-600 focus:ring-4 focus:ring-blue-200 rounded dark:text-indigo-600 dark:border-blue-600 dark:hover:text-white dark:hover:bg-blue-500 dark:focus:ring-blue-600 dark:focus:border-blue-600 focus:outline-none'
      case 'danger':
        return 'border text-red-500 border-red-500 hover:text-white hover:bg-red-500 focus:ring-4 focus:ring-red-200 rounded dark:text-red-500 dark:border-red-500 dark:hover:text-white dark:hover:bg-red-500 dark:focus:ring-red-600 dark:focus:border-red-600 focus:outline-none'
      case 'warning':
        return 'border text-yellow-500 border-yellow-500 hover:text-white hover:bg-yellow-500 focus:ring-4 focus:ring-yellow-200 rounded dark:text-yellow-500 dark:border-yellow-500 dark:hover:text-white dark:hover:bg-yellow-500 dark:focus:ring-yellow-600 dark:focus:border-yellow-600 focus:outline-none'
      case 'secondary':
        return 'border text-gray-500 border-gray-500 hover:text-white hover:bg-gray-500 focus:ring-4 focus:ring-gray-200 rounded dark:text-gray-500 dark:border-gray-500 dark:hover:text-white dark:hover:bg-gray-500 dark:focus:ring-gray-600 dark:focus:border-gray-600 focus:outline-none'
      case 'success':
        return 'border text-green-500 border-green-500 hover:text-white hover:bg-green-500 focus:ring-4 focus:ring-green-200 rounded dark:text-green-500 dark:border-green-500 dark:hover:text-white dark:hover:bg-green-500 dark:focus:ring-green-600 dark:focus:border-green-600 focus:outline-none'
      case 'transparent':
        return 'border text-gray-800 border-gray-200 bg-transparent hover:bg-gray-200 focus:ring-4 focus:ring-gray-200 rounded dark:bg-gray-600 dark:hover:bg-gray-500 focus:outline-none dark:focus:ring-gray-600'
    }
  }
  return
})
const sizeClass = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-2 py-1 text-sm'
    case 'md':
      return 'py-2 px-3'
    case 'lg':
      return 'px-6 py-3 text-lg'
  }
  return
})
</script>
