<template>
  <div>
    <div class="mx-auto max-w-[800px] p-4 py-6">
      <div class="mb-3 bg-white p-3 border rounded">
        <div class="font-semibold mb-4">
          Scoreboard Settings
        </div>
        <div class="text text-gray-700 mb-2">
          Tolerance Display
        </div>
        <div class="flex items-center gap-3">
          <FormInput size="sm" :form="form" field="warning_tolerance_from" />
          <div> to </div>
          <FormInput size="sm" :form="form" field="warning_tolerance_to" />
          <div>
            % Below Target
          </div>
        </div>
        <div class="mt-3 text-right border-t pt-3">
          <Button :disabled="form.busy" @click="submit" size="md" variant="primary">
            <Spinner v-if="form.busy" class="inline-block mr-2" />
            Save
          </Button>
        </div>
      </div>

      <Retire :okrx="okrx"/>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref, onMounted, computed } from 'vue';
import { Spinner } from 'flowbite-vue';

// types
import type { Okrx } from '@/types/Okrx/Okrx';

// stores
import { okrxStore } from '@/stores/okrx/okrx';

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue';
import Button from '@/components/atomic-design/atoms/Button.vue';

// relative components
import Retire from './components/Retire.vue';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})

// state
const form = ref<Form>(new Form({
  warning_tolerance_from: null,
  warning_tolerance_to: null,
}))

// functions
function submit() {
  okrxStore().patch(props.okrx.okrx_id, form.value)
}

onMounted(() => {
  form.value.fill(props.okrx)
})
</script>