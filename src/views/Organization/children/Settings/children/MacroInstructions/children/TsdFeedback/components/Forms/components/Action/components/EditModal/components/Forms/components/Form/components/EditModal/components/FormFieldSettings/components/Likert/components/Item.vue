<template>
  <div class="flex rounded bg-white border items-center">
    <div class="grow">
      <input
        class="p-2 w-full rounded-l"
        @change="update"
        v-model="form.label"
        placeholder="Label"
      />
    </div>
    <div class="w-[40px]">
      <input class="w-full p-2" @change="update" v-model="form.value" placeholder="Value" />
    </div>
    <div>
      <button class="p-2">
        <Fa :icon="['fal', 'trash-alt']" class="hover:text-danger" />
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
const emits = defineEmits(['updated'])

// states
const form = ref<Form>(
  new Form({
    label: null,
    value: null
  })
)

// functions
function update() {
  emits('updated', {
    ...props.option,
    ...form.value.data()
  })
}

onMounted(() => {
  form.value.fill(props.option)
})
</script>
