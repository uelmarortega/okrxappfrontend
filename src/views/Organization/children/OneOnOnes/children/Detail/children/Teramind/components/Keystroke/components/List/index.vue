<template>
  <div>
    <div class="flex">
      <div>
        <div class="text-md font-semibold mb-3">Keystroke Activity</div>
      </div>
    </div>

    <div class="relative">
      <InfiniteScrollTable v-if="isLoaded" :query="query" :store="keystrokeStore()" identifierField="id"
        :activities="activities" class="w-full max-h-[400px] top-full translate-y-[1px]">
        <template v-slot:header>
          <tr class="bg-gray-50 text-center th:border-r">
            <th class="px-4 py-2 text-gray-700 text-center border-r border-l font-bold text-base w-[300px]">
              Timestamp
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base w-[300px]">
              Computer
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Keystrokes</th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="border-r border-b border-l text-base py-2 px-4">
            {{ row.datetime }}
          </td>
          <td class="border-r border-b text-base py-2 px-4">
            {{ row.computer }}
          </td>
          <td class="border-r border-b text-base py-2 px-4 !max-w-[500px] !break-words !whitespace-normal">
            {{ row.keystrokes }}
          </td>
        </template>
      </InfiniteScrollTable>
      <div v-else class="animate-pulse p-3 mx-auto flex items-center justify-center">
        <div class="mx-auto p-4">
          Initializing Keystrokes...
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, onMounted, watch } from 'vue'

// stores
import { keystrokeStore } from '@/stores/teramind/keystroke'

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

// computed
const query = computed(() => {
  return {
    from: props.form.from,
    to: props.form.to,
    user_id: props.form.user_id,
  }
})

function fetch() {
  isLoaded.value = false
  keystrokeStore().get({ params: { ...query.value, page: 1 }, use_fetch_history: true }).then(() => {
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