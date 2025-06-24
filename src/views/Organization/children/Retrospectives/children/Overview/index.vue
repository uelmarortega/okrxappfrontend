<template>
  <div v-if="isViewable && retrospective" class="h-full flex flex-col">
    <div class="border-b bg-white flex items-center dark:bg-black-900 dark:border-b-gray-800">
      <div class="mr-auto text-lg p-3 font-semibold dark:text-white">
        {{ retrospective.name }}
        <span v-if="retrospective.deleted_at" class="text-red-500">
          (Archived)
        </span>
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
import { useRoute, useRouter } from 'vue-router'

// stores
import { retrospectiveStore } from '@/stores/retrospective/retrospective'

// composables
import useRetrospective from '@/composables/utils/Retrospective/useRetrospective'

// common components
import UnableToAccessPage from '@/components/atomic-design/atoms/UnableToAccessPage.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'
import { sessionStore } from '@/stores/session/session'
import Model from '@/enum/modules/Model'

const route = useRoute()
const router = useRouter()
const isLoaded = ref(false)
const retrospective = computed(() =>
  retrospectiveStore().entries.find(
    (i) => i.retrospective_id == Number(route.params.retrospective_id)
  )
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
      ...(route.query.trashed && { trashed: route.query.trashed }),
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
        'schedule',
        'latestChild.latestSession'
      ]
    })
    .then((data) => {
      isLoaded.value = true

      // redirect if retro is not recurring
      if (data.schedule.is_recurring === false) {
        router.push({
          name: 'retrospective.introduction',
          params: { retrospective_id: data.retrospective_id }
        })
      }
    })
}

onMounted(async () => {
  await retrospectiveStore().listen(parseInt(route.params.retrospective_id.toString()))
  sessionStore().listen(Number(route.params.retrospective_id), Model.Retrospective)
  fetch()
})
</script>
