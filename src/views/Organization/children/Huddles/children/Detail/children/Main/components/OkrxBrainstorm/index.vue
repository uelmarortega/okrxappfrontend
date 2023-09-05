<template>
  <div>
    <Okrx v-for="(okrx) in okrxs" :key="okrx.okrx_id" :okrx="okrx" />
    <Create :okrxableId="okrxableId" :okrxableType="okrxableType" :order="okrxs.length + 1" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch } from 'vue';

// store
import { okrxStore } from '@/stores/okrx/okrx';

// relative components
import Okrx from './components/Okrx/index.vue'
import Create from './components/Create.vue'

const props = defineProps({
  okrxableId: {
    type: [String, Number],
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
const okrxs = computed(() => okrxStore().entries.filter((entry: any) => {
  return entry.okrxable_id === props.okrxableId && entry.okrxable_type === props.okrxableType && entry.type === 'okr'
}))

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

// lifecycle
onMounted(() => {
  fetch()
})

// watch
watch(() => [props.okrxableId, props.okrxableType], () => {
  fetch()
})
</script>