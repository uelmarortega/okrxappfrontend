<template>
  <div v-if="isViewable && retrospective" class="h-full flex flex-col">
    <div class="border-b bg-white flex items-center">
      <div class="mr-auto text-lg p-3 font-semibold">
        {{ retrospective.name }}
      </div>
      <div class="p-3 pr-5 text-primary font-semibold">
        {{ useDateFormatter().formatDate(oneOnOneStore().currentDate, 'cccc, LLL do, yyyy') }}
      </div>
    </div>
    <div class="relative grow">
      <PerfectScrollbar class="!absolute h-full w-full">
        <router-view :retrospective="retrospective" />
      </PerfectScrollbar>
    </div>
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
import { retrospectiveStore } from '@/stores/retrospective/retrospective'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'
import useRetrospective from '@/composables/utils/Retrospective/useRetrospective'

// common components
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'

const route = useRoute()
const isLoaded = ref(false)
const retrospective = computed(() =>
  retrospectiveStore().entries.find((i: any) => i.one_on_one_id == route.params.one_on_one_id)
)
const isViewable = computed(() => {
  if (isLoaded.value && retrospective.value) {
    return useRetrospective().checkIfAuthCanView(retrospective.value)
  }
  return
})

// methods
function fetch() {
  return retrospectiveStore()
    .find(route.params.retrospective_id.toString(), {
      eager_loads: [
        'retrospectiveUsers.user.profile',
        'videoRoom',
        'latestSession.attendances',
        'countdownTimer',
        'questionForm.formFields.formResponses',
        'retrospectiveFormat.retrospectiveTabs.retrospectiveEntries.user.profile',
        'retrospectiveFormat.retrospectiveTabs.retrospectiveEntries.emojiReactions',
        'retrospectiveActionItems.user.profile',
        'retrospectiveActionItems.retrospectiveActionItemable',
        'schedule'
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
