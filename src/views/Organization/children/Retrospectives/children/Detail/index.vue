<template>
  <div v-if="isLoaded && retrospective" class="h-full flex flex-col">
    <div class="bg-white border-b flex items-center">
      <div class="p-3">
        <div class="text-lg font-semibold">
          {{ retrospective.name }}
        </div>
      </div>
      <div class="mx-auto">
        <CountdownTimer
          :timerableId="retrospective.retrospective_id"
          timerableType="retrospective"
        />
      </div>
      <div class="flex p-3">
        <SessionTimer class="mr-3" />
        <SessionControls
          v-if="authRetrospectiveUser"
          :role="authRetrospectiveUser.role"
          :sessionableId="retrospective.retrospective_id"
          sessionableType="retrospective"
        />
      </div>
    </div>
    <div class="grow flex">
      <div class="grow flex flex-col">
        <div class="p-4">
          <Navigation :retrospective="retrospective" />
        </div>
        <div class="flex-1 relative">
          <PerfectScrollbar class="!absolute w-full h-full flex flex-col">
            <div class="grow px-3 pb-3 flex">
              <div class="relative grow">
                <router-view :retrospective="retrospective" />
              </div>
            </div>
          </PerfectScrollbar>
        </div>
      </div>
      <div class="bg-white border-l relative w-[60px]">
        <Participants :retrospective="retrospective" />
      </div>
    </div>
  </div>
  <div class="absolute-center" v-else>
    <LoadingIndicator />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

// stores
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { authStore } from '@/stores/auth'
import { retrospectiveUserStore } from '@/stores/retrospective/retrospective_user'

// common components
import SessionControls from '@/components/atomic-design/organisms/SessionControls/index.vue'
import SessionTimer from '@/components/atomic-design/organisms/Timer/SessionTimer/index.vue'
import CountdownTimer from '@/components/atomic-design/organisms/Timer/CountdownTimer/index.vue'
import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'

// relative components
import Participants from './components/Participants/index.vue'
import Navigation from './components/Navigation/index.vue'

// states
const isLoaded = ref(false)
const route = useRoute()

// computed
const retrospective = computed(() =>
  retrospectiveStore().entries.find((i: any) => i.retrospective_id == route.params.retrospective_id)
)
const authRetrospectiveUser = computed(() =>
  retrospectiveUserStore().entries.find(
    (i) =>
      i.retrospective_id == retrospective.value?.retrospective_id &&
      i.user_id == authStore().user?.user_id
  )
)

// functions
function fetch() {
  retrospectiveStore()
    .find(route.params.retrospective_id.toString(), {
      eager_loads: [
        'retrospectiveUsers.user.profile',
        'videoRoom',
        'todaysSession',
        'latestSession',
        'countdownTimer'
      ]
    })
    .then(() => {
      isLoaded.value = true
    })
}

onMounted(async () => {
  retrospectiveStore().listen(route.params.retrospective_id.toString())
  fetch()
})
</script>
