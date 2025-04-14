<template>
  <div class="item flex gap-3 p-3 border-b hover:bg-gray-100 rounded relative dark:hover:bg-black-600 dark:border-b-gray-600">
    <div class="flex-1">
      <Textarea :class="item.id" rows="2" debounce="500" @change="handleChange" inputClass="text-sm" v-model="form.top_challenge" emitChangeOnModelUpdate autoResize />
    </div>
    <div class="flex-1">
      <Textarea rows="2" debounce="500" @change="handleChange" inputClass="text-sm" v-model="form.option_opportunity" emitChangeOnModelUpdate autoResize />
    </div>

    <div
      @click="remove"
      class="remove-btn absolute top-0 right-0 translate-x-[50%] translate-y-[-50%] text-white bg-danger h-4 w-4 rounded-full cursor-pointer">
      <Fa :icon="['fal', 'close']" class="absolute-center text-sm" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, watch } from 'vue';

// common components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
})

const emits = defineEmits(['updated', 'removed'])

// refs
const form = ref(new Form({
  top_challenge: null,
  option_opportunity: null,
}))

// functions
function handleChange() {
  emits('updated', {
    ...props.item,
    ...form.value.data()
  })
}
function remove() {
  Swal.fire({
    title: `Discard Item`,
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
  }).then((result) => {
    if (result.isConfirmed) {
      emits('removed', props.item)
      Swal.close()
    }
  })
}

watch(() => props.item, () => {
  form.value.update(props.item)
}, { immediate: true })
</script>
<style scoped lang="scss">
.item {
  .remove-btn {
    display: none;
  }

  &:hover {
    .remove-btn {
      display: block;
    }
  }
}
</style>