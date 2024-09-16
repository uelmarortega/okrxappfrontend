<template>
  <div v-if="oneOnOne" class="h-full flex flex-col">
    <div class="border-b bg-white flex items-center">
      <div class="mr-auto text-lg p-3">
        {{ oneOnOne.name }}
      </div>
      <div class="p-3 pr-5 text-primary font-semibold">
        {{ useDateFormatter().formatDate(oneOnOneStore().currentDate, 'cccc, LLL do, yyyy') }}
      </div>
    </div>

    <Info :one-on-one="oneOnOne" />
    <History :one-on-one="oneOnOne" />

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// relative components
import Info from './components/Info.vue'
import History from './components/History.vue'

const route = useRoute()

const oneOnOne = computed(() =>
  oneOnOneStore().entries.find((i: any) => i.one_on_one_id == route.params.one_on_one_id)
)

// methods
async function fetch() {
  await oneOnOneStore()
    .find(route.params.one_on_one_id.toString(), {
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
      // isLoaded.value = true
    })
}


onMounted(async () => {
  await fetch()
})

</script>