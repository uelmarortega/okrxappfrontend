<template>
  <div>
    <button @click="edit">
      <Fa :icon="['fal', 'pen']" />
    </button>
    <EditModal ref="editModal" :tsd-feedback="tsdFeedback"/>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';

// types
import type { TsdFeedback } from '@/types/TsdFeedback/TsdFeedback';

// relative components
import EditModal from './components/EditModal/index.vue';

const props = defineProps({
  tsdFeedback: {
    type: Object as PropType<TsdFeedback>,
    required: true
  }
})

// states
const editModal = ref<InstanceType<typeof EditModal>>();

// functions
function edit() {
  editModal.value?.show()
}
</script>