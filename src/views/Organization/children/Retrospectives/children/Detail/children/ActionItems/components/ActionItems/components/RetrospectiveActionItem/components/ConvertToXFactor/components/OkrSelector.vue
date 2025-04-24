<template>
  <div class="border-t border-b bg-gray-200 p-3 dark:bg-black-800/50 dark:border-t-gray-600 dark:border-b-gray-600">
    <div class="mb-3 dark:text-black-400">
      Objective and Key Result
      <div class="text text-gray-500 dark:text-black-400">
        Choose which Objective and Key Result this <b>XFactor</b> should be added to.
      </div>
    </div>

    <div v-if="form.okrxable_id">
      <div v-if="!isLoading">
        <div class="flex mb-2" v-for="okrx in okrxs" :key="okrx.okrx_id">
          <div class="pt-2">
            <Radio :id="'okrxable_id-'+okrx.okrx_id" name="okrxable_id" v-model="form.parent_id" :value="okrx.okrx_id+''" />
          </div>
          <div class="flex-1 relative">
            <Okrx readOnly hideXfactors :okrx="okrx" />
            <div @click="selectItem('okrxable_id-'+okrx.okrx_id)" class="absolute block w-full h-full z-50 top-0 left-0"></div>
          </div>
        </div>
      </div>
      <LoaderPlaceholder v-else class="mb-3" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue';
import { Radio } from 'flowbite-vue'

// stores
import { okrxStore } from '@/stores/okrx/okrx';

// common components
import Okrx from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/index.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import OkrxType from '@/enum/modules/okrx/OkrxType';

const props = defineProps({
  form: {
    type: Form,
    required: true
  },
})

// refs
const isLoading = ref(false)

// computed
const okrxs = computed(() => okrxStore().entries.filter(i => i.okrxable_id === props.form.okrxable_id && i.okrxable_type === props.form.okrxable_type && i.type === OkrxType.Okr))

let abortController: AbortController | null = null

// functions
function fetch() {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()
  isLoading.value = true

  okrxStore().get({
    params: {
      eager_loads: ['okrxWaypoints', 'okrxEntries'],
      okrxable_id: props.form.okrxable_id,
      okrxable_type: props.form.okrxable_type,
      type: OkrxType.Okr,
      not_paginated: true
    },
    abort_controller: abortController
  })
  .then(() => {
    isLoading.value = false
  })
}
function selectItem(id: any) {
  document.getElementById(id)?.click()
}

watch(() => props.form.okrxable_id, () => {
  if (props.form.okrxable_id) {
    fetch()
  }
})
</script>