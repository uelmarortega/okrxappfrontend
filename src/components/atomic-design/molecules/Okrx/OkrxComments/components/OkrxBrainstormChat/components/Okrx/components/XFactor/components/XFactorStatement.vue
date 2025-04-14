<template>
  <input @change="submit" ref="input" v-model="form.xfactor_statement" type="text"
    :style="{ paddingRight: `${paddingRight}px` }"
    :class="okrx.status != Status.Draft ? 'rounded-t border-b border-gray-300 dark:border-b-gray-600' : 'rounded'"
    class="pl-8 border-0 text-gray-900 text-sm focus:ring-blue-500 focus:border-blue-500 block w-full p-1 px-3 dark:bg-black-600 dark:text-white"
    placeholder="Type your XFactor here" required />
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref, watch, type PropType } from 'vue';

// custom types
import type { Okrx } from '@/types/Okrx/Okrx';
import { okrxStore } from '@/stores/okrx/okrx';
import Status from '@/enum/modules/okrx/Status';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  paddingRight: {
    type: Number,
    default: 0
  },
})

// state
const input = ref<HTMLInputElement>()
const form = ref(
  new Form({
    xfactor_statement: null,
    type: 'xfactor'
  })
)

// methods
function submit() {
  okrxStore().patch(props.okrx.okrx_id, form.value)
}

onMounted(() => {
  form.value.fill(props.okrx)
})

watch(
  () => props.okrx.xfactor_statement,
  () => {
    form.value.fill(props.okrx)
  }
)
</script>