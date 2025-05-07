<template>
  <ul class="custom-bread-crumb flex p-0 m-0">
    <li v-for="(link, index) in links" :key="link.name" class="flex pr-[10px] pl-0 text-gray-400">
      <div>
        <RouterLink
          v-if="link.name != currentRoute && link.name"
          v-slot="{ href, isActive, navigate }"
          :to="{ name: link.name }"
        >
          <a
            :href="href"
            @click="navigate"
            :class="{ 'router-link-active': isActive }"
            class="flex items-center rounded text-gray-600"
          >
            <div class="link-label dark:text-white">
              {{ link.label }}
            </div>
          </a>
        </RouterLink>
        <div v-else class="text-gray-900 dark:text-black-400">
          {{ link.label }}
        </div>
      </div>
      <div v-if="index < links.length - 1" class="divider pl-[10px]">
        <Fa :icon="['fal', 'chevron-right']" class="text-gray-600" />
      </div>
    </li>
  </ul>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps({
  breadCrumbs: {
    type: Array as PropType<Array<any>>,
    default: () => []
    // required: true
  }
})

const route = useRoute()

const links = computed(() => {
  var links: Array<any> = []

  route.matched.map((i) => {
    if (i.meta?.label) {
      links.push({
        ...i,
        label: i.meta?.label
      })
    }
  })

  if (props.breadCrumbs?.length > 0) {
    links = [...links, ...props.breadCrumbs]
  }
  return links
})

const currentRoute: any = computed(() => {
  return route.name
})
</script>
