<template>
  <Modal ref="modal">
    <div class="w-[1100px] bg-white rounded">
      <div class="flex items-center border-b px-6 py-4">
        <p class="font-bold text-gray-900">Pick a date</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue';
import { Button, Spinner } from 'flowbite-vue';

// lib
import Form from '@/lib/Form';

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue';

const props = defineProps({
  okrx: {
    type: Object,
    required: true
  },
})

// state
const modal = ref<typeof Modal>()

const show = () => {
  if (modal.value) {
    modal.value.show()
  }
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

defineExpose({
  show,
  hide
})
</script>