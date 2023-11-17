<template>
  <div>
    <router-view v-if="isLoaded" :huddle="huddle" />
    <div class="absolute-center" v-else>
      <LoadingIndicator />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

// stores
import { huddleStore } from '@/stores/huddle/huddle'

// common components
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'

const route = useRoute()

// state
const isLoaded = ref(false)

// computed
const huddle = computed(() =>
  huddleStore().entries.find((i: any) => i.huddle_id == route.params.huddle_id)
)

const fetch = () => {
  huddleStore()
    .find(route.params.huddle_id.toString(), {
      eager_loads: [
        'huddleUsers.user.profile',
        'videoRoom',
        'todaysSession.stopwatch',
        'latestSession.stopwatch',
        'schedule',
      ]
    })
    .then(() => {
      isLoaded.value = true
    })
}

onMounted(async () => {
  huddleStore().listen(route.params.huddle_id.toString())
  fetch()
})
</script>
