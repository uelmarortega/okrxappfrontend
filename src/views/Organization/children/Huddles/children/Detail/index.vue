<template>
  <div>
    <router-view v-if="isViewable" :huddle="huddle" />
    <UnableToAccessPage v-else-if="isLoaded" />
    <div class="absolute-center" v-else>
      <LoadingIndicator />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

// composables
import useHuddle from '@/composables/utils/Huddle/useHuddle';

// stores
import { huddleStore } from '@/stores/huddle/huddle'

// common components
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'

const route = useRoute()

// state
const isLoaded = ref(false)

// computed
const huddle = computed(() =>
  huddleStore().entries.find((i: any) => i.huddle_id == route.params.huddle_id)
)
const isViewable = computed(() => {
  if (isLoaded.value && huddle.value) {
    return useHuddle().checkIfAuthCanView(huddle.value)
  }
  return
})

const fetch = () => {
  huddleStore()
    .find(route.params.huddle_id.toString(), {
      eager_loads: [
        'huddleUsers.user.profile',
        'huddleUsers.user.birdProfile',
        'huddleUsers.user.loveLanguage',
        'huddleUsers.user.latestUserLeave',
        'videoRoom',
        'todaysSession.stopwatch',
        'latestSession.stopwatch',
        'todaysSession.attendances',
        'latestSession.attendances',
        'schedule',
        'department'
      ],
      eager_load_counts: [
        'unreadChats'
      ],
    })
    .then(() => {
      isLoaded.value = true
    })
}

watch(() => route.params.huddle_id, () => {
  isLoaded.value = false
  if (route.params.huddle_id) {
    huddleStore().listen(route.params.huddle_id.toString())
    fetch()
  }
}, { immediate: true })
</script>
