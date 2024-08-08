<template>
  <div>
    <div class="flex">
      <div>
        <div class="text-md font-semibold mb-3">Website Activity</div>
      </div>
    </div>

    <div class="relative">
      <InfiniteScrollTable v-if="isLoaded" :query="query" :store="websiteStore()" identifierField="id"
        :activities="activities" class="w-full max-h-[400px] top-full translate-y-[1px]">

        <template v-slot:header>
          <tr class="bg-gray-50 text-center th:border-r">
            <th class="px-4 py-2 text-gray-700 text-center border-r border-l font-bold text-base w-[300px]">
              App name
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base w-[300px]">
              Date and Time Accessed
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base w-[100px]">Duration</th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base w-[200px]">URL</th>
          </tr>
        </template>

        <template v-slot:body="row">
          <td class="border-r border-b text-base py-2 px-4 border-l">
            <div class="flex items-center" v-tippy="`${row.website}`">
              <div><img class="activity-icon mr-3" :src="`data:image/png;base64,${row.app_icon}`" /></div>
              <div class="text-ellipsis overflow-hidden whitespace-nowrap w-[200px]">{{ row.website }}</div>
            </div>
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            {{ row.datetime }}
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            {{ row.duration }}
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            {{ row.url }}
          </td>
        </template>
      </InfiniteScrollTable>
      <div v-else class="animate-pulse p-3 mx-auto flex items-center justify-center">
        <div class="mx-auto p-4">
          Initializing Websites...
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, onMounted, watch } from 'vue'

// stores
import { websiteStore } from '@/stores/teramind/website'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// relative components
import InfiniteScrollTable from '@/views/Organization/children/OneOnOnes/children/Detail/children/Teramind/components/InfiniteScrollTable.vue'


const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
  activities: {
    type: Object,
    required: true
  }
})

// refs
const isLoaded = ref(false)

const query = computed(() => {
  return {
    from: props.form.from,
    to: props.form.to,
    user_id: props.form.user_id,
  }
})

function fetch() {
  isLoaded.value = false
  websiteStore().get({ params: { ...query.value, page: 1 }, use_fetch_history: true }).then(() => {
    isLoaded.value = true
  })
}

onMounted(() => {
  fetch()
})

watch(
  () => props.activities,
  () => {
    fetch()
  },
  { immediate: false }
)

</script>

<style lang="scss" scoped>
.panel {
  position: absolute;
  width: 100%;
  left: 0px;
  transition: 200ms ease all;
}
</style>