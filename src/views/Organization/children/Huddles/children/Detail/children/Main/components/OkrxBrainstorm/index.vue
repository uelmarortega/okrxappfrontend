<template>
  <div>
    <Draggable class="relative min-h-[50px]" :list="okrxs" @sorted="handleSorted" :group="'okrx'" handleButtonTop="5px"
      identifier-field="okrx_id">
      <template v-slot:body="item">
        <Okrx :okrx="item" />
      </template>
    </Draggable>
    <Create :okrxableId="okrxableId" :okrxableType="okrxableType" :order="okrxs.length + 1" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch } from 'vue';

// store
import { okrxStore } from '@/stores/okrx/okrx';

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue';

// relative components
import Okrx from './components/Okrx/index.vue'
import Create from './components/Create.vue'

const props = defineProps({
  okrxableId: {
    type: Number,
    required: true
  },
  okrxableType: {
    type: String,
    required: true
  }
})

// state
const abortController: any = ref(null)

// computed
const okrxs: any = computed(() => okrxStore().entries.filter((entry: any) => {
  return entry.okrxable_id === props.okrxableId && entry.okrxable_type === props.okrxableType && entry.type === 'okr'
}).sort((a: any, b: any) => a.order - b.order))

// functions
function fetch() {
  okrxStore().get({
    params: {
      okrxable_id: props.okrxableId,
      okrxable_type: props.okrxableType,
      not_paginated: true
    },
    abort_controller: abortController.value,
    use_fetch_history: true
  })
}

// function
function handleSorted(data: Array<any>) {
  okrxStore().sort({
    sort_data: data.map((i: any, index: number) => ({ okrx_id: i.okrx_id, order: index + 1 })),
  })
}

// watch
watch(() => [props.okrxableId, props.okrxableType], async () => {
  await okrxStore().listen(props.okrxableId, props.okrxableType)
  fetch()
}, { immediate: true })
</script>