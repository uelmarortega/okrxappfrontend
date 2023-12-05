<template>
  <div>
    <button @click="showSetDate"
      v-tippy="{ content: form.due_date ? useDateFormatter().formatDate(form.due_date, 'eeee, MMMM do, yyyy') : 'Set Due Date' }"
      :class="form.due_date ? 'text-primary' : ''">
      <Fa :icon="['fal', 'calendar']" />
    </button>
    <SetDateModal ref="setDate" :form="form" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// relative components
import SetDateModal from './components/SetDateModal.vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'


const setDate: any = ref(null)
defineProps({
  form: {
    type: Object,
    required: true
  },
  status: {
    type: String,
    required: true
  }
})

function showSetDate() {
  setDate.value.show()
}

</script>