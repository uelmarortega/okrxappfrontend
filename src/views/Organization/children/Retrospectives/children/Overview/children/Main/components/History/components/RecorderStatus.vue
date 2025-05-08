<template>
  <div>
    <div v-if="isSessionComplete">
      <div v-tippy="'View Session Recording'"
        class="px-3 py-1 ml-2 rounded border bg-white cursor-pointer dark:bg-black-600 dark:text-white dark:border-gray-600" @click="handleViewRecording">
        <Fa :icon="['fal', 'video']" />
      </div>
    </div>
  </div>

  <SessionRecorderModal v-if="session" ref="sessionRecorderModal" :actionableData="retrospective" :actionableId="retrospective.retrospective_id"
    :actionableType="Model.OneOnOne" :session="session" />
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective';

// enums
import Model from '@/enum/modules/Model';

// stores
import { sessionStore } from '@/stores/session/session';

// common components
import SessionRecorderModal from '@/components/atomic-design/organisms/RecorderModal/index.vue';


const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})


const sessionRecorderModal = ref<InstanceType<typeof SessionRecorderModal>>()

const session = computed(() => sessionStore().entries.find(i => i.sessionable_id == props.retrospective.retrospective_id && i.sessionable_type == 'retrospective'))
const isSessionComplete = computed(() =>
  session.value?.status === 'completed' &&
  session.value?.transcription_status === 'completed' &&
  session.value?.recording_status === 'completed'
);

function handleViewRecording() {
  if (isSessionComplete.value) {
    sessionRecorderModal.value?.show();
  }
}


</script>