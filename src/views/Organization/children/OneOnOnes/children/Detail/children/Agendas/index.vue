<template>
  <div class="p-4 pb-[150px]">
    <div class="container" v-if="session">
      <div class="mb-5">
        <div class="text-lg font-semibold">Agenda</div>
        <Timer macro="agendas" />
      </div>

      <div v-if="!isLoading">
        <v1 v-if="showOldVersion" :oneOnOne="oneOnOne" :session="session" />
        <v2 v-else :oneOnOne="oneOnOne" :session="session" />
      </div>
      <div v-else>
        <LoaderPlaceholder />
      </div>
    </div>
    <div v-else class="text-center" :class="{ 'absolute-center': !isExport }">
      <div class="text-primary mb-3">
        <Fa :icon="['fal', 'circle-o']" class="text-[50px]" />
      </div>
      <div>
        <div class="text-lg">Meeting Agendas</div>
        <div class="text-sm mb-3">
          The agenda helps ensure that your meeting stays focused and on track.
        </div>
        <CreateSession label="Write meeting agenda" :one-on-one="oneOnOne" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType, ref } from 'vue'
import { parseISO } from 'date-fns'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import Timer from '../../components/Timer.vue'

// relative components
import CreateSession from '../../components/CreateSession.vue'
import v1 from './components/v1/index.vue'
import v2 from './components/v2/index.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
  },
  isExport: {
    type: Boolean
  },
})

// state
const isLoading = ref(false)

// computed
const showOldVersion = computed(() => {
  if (props.session?.session_date) {
    return parseISO(props.session.session_date).getTime() < parseISO('2024-04-26').getTime()
  }
  return
})
</script>
