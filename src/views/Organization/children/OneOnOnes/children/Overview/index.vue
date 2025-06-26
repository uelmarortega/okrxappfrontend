<template>
  <div v-if="isViewable && oneOnOne" class="h-full flex flex-col">
    <div class="border-b bg-white flex items-center my-[0.03rem] dark:bg-black-900 dark:border-b-gray-800">
      <div class="mr-auto text-lg p-3 font-semibold dark:text-white">
        {{ oneOnOne.name }}
        <span v-if="oneOnOne.deleted_at" class="text-red-500"> (Archived)</span>
      </div>
      <div class="p-3 pr-5 text-primary font-semibold dark:text-white">
        {{ useDateFormatter().formatDate(timerStore().date, 'cccc, LLL do, yyyy') }}
      </div>
    </div>
    <Info :one-on-one="oneOnOne" />
    <NextSchedule v-if="!oneOnOne.deleted_at" :one-on-one="oneOnOne" />
    <History :one-on-one="oneOnOne" />
  </div>
  <UnableToAccessPage v-else-if="isLoaded" />
  <div class="absolute-center" v-else>
    <LoadingIndicator />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { timerStore } from '@/stores/timer'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'
import useOneOnOne from '@/composables/utils/OneOnOne/useOneOnOne'

// common components
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'

// relative components
import Info from './components/Info.vue'
import NextSchedule from './components/NextSchedule.vue'
import History from './components/History/index.vue'


const route = useRoute()
const isLoaded = ref(false)
const oneOnOne = computed(() =>
  oneOnOneStore().entries.find((i: any) => i.one_on_one_id == route.params.one_on_one_id)
)
const isViewable = computed(() => {
  if (isLoaded.value && oneOnOne.value) {
    return useOneOnOne().checkIfAuthCanView(oneOnOne.value)
  }
  return
})

// methods
async function fetch() {
  await oneOnOneStore()
    .find(route.params.one_on_one_id.toString(), {
      ...(route.query.trashed && { trashed: route.query.trashed }),
      eager_loads: [
        'oneOnOneUsers',
        'oneOnOneUsers.user',
        'oneOnOneUsers.user.profile',
        'oneOnOneUsers.user.organizations',
        'oneOnOneClient',
        'schedule',
        'oneOnOneClient.organization',
        'latestSession',
      ]
    })
    .then(() => {
      isLoaded.value = true
    })
}

onMounted(async () => {
  await fetch()
})

</script>