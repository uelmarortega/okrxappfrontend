<template>
    <div v-if="!isFetching" class="h-full flex items-center">
      <div v-if="shouldCreateNewChild" class="mx-auto bg-white w-[500px] h-[300px] shadow rounded-md">
        <!-- <RetroFormatSelection :retrospective="retrospective" /> -->
      </div>
      <div v-else>
        Redirecting...
      </div>
    </div>
    <div v-else>
      <LoadingIndicator />
    </div>
  </template>
  <script setup lang="ts">
  // npm dependencies
  import { computed, onMounted, ref, type PropType } from 'vue'
  import { isToday, parseISO } from 'date-fns'
  import { useRouter } from 'vue-router'
  
  // types
  import type { Retrospective } from '@/types/Retrospective/Retrospective'
  import SessionStatus from '@/enum/modules/session/SessionStatus'
  
  // stores
  import { retrospectiveStore } from '@/stores/retrospective/retrospective'
  import { sessionStore } from '@/stores/session/session'
  
  // common components
  import LoadingIndicator from '@/components/atomic-design/molecules/LoadingIndicator.vue'

  // relative components
  import RetroFormatSelection from './components/RetroFormatSelection.vue'
  
  const props = defineProps({
    retrospective: {
      type: Object as PropType<Retrospective>,
      required: true
    }
  })
  
  const router = useRouter()
  
  // refs
  const isFetching = ref(false)
  
  // computed
  const latestChildRetrospective = computed(() => {
    return retrospectiveStore()
      .entries.filter((i) => i.parent_id == props.retrospective?.retrospective_id)
      .sort((a, b) => b.retrospective_id - a.retrospective_id)[0]
  })
  const latestSession = computed(() =>
    sessionStore().entries.find(
      (i) =>
        i.sessionable_id == latestChildRetrospective.value?.retrospective_id &&
        i.sessionable_type == 'retrospective'
    )
  )
  const shouldCreateNewChild = computed(() => {
    if (latestSession.value?.status == SessionStatus.Completed) {
      const session_date = parseISO(latestSession.value.session_date)
      return !isToday(session_date)
    }
  
    return latestSession.value == null
  })
  
  // functions
  function fetchLatestChild() {
    isFetching.value = true
    retrospectiveStore()
      .find(props.retrospective.retrospective_id, {
        eager_loads: ['latestChild']
      })
      .then(() => {
        isFetching.value = false
  
        if (! shouldCreateNewChild.value) {
          router.push({ name: 'retrospective', params: { retrospective_id: latestChildRetrospective.value.retrospective_id } })
        }
      })
  }
  
  onMounted(() => {
    fetchLatestChild()
  })
  </script>
  