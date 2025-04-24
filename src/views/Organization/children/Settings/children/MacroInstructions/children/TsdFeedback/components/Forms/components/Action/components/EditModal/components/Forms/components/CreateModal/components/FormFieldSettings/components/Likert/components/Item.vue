<template>
  <div class="flex rounded bg-white border items-center dark:border-gray-600 dark:bg-black-600">
    <div class="grow">
      <input
        class="p-2 w-full rounded-l dark:bg-black-600 dark:text-white"
        @change="update"
        v-model="form.label"
        placeholder="Label"
      />
    </div>
    <div class="w-[40px]">
      <input class="w-full p-2 dark:bg-black-600 dark:text-white" @change="update" v-model="form.value" placeholder="Value"/>
    </div>
    <div>
      <button class="p-2" @click="remove">
        <Fa :icon="['fal', 'trash-alt']" class="hover:text-danger dark:text-black-400 dark:hover:text-white" />
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref } from 'vue'

const props = defineProps({
  option: {
    type: Object,
    required: true
  }
})
const emits = defineEmits(['updated', 'removed'])

// states
const form = ref<Form>(
  new Form({
    label: null,
    value: null
  })
)

// methods
function update() {
  emits('updated', {
    ...props.option,
    ...form.value.data()
  })
}
function remove() {
  Swal.fire({
    title: `Remove ${form.value.label}?`,
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.close()
      
      emits('removed', props.option)
    }
  })
}

onMounted(() => {
  form.value.fill(props.option)
})
</script>
