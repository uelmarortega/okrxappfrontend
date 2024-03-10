<template>
    <InfiniteScroll
      ref="infiniteScroll"
      :query="query"
      identifier-field="organization_id"
      :store="okrxStore()"
      class="!absolute h-full p-4"
      containerClass="max-w-[1000px] mx-auto"
    >
      <template v-slot:body="item">
        <div class="mb-3">
          <OkrxVue v-if="item.type == OkrxType.Okr" @restored="refresh" :okrx="item" hideXfactors />
          <XfactorVue
            @restored="refresh"
            v-else-if="item.type == OkrxType.Xfactor"
            :okrx="item"
            hideXfactors
          />
        </div>
      </template>
    </InfiniteScroll>
  </template>
  <script setup lang="ts">
  // npm dependencies
  import { computed, ref } from 'vue'
  
  // enums
  import OkrxType from '@/enum/modules/okrx/OkrxType'
  
  // stores
  import { okrxStore } from '@/stores/okrx/okrx'
  
  // common components
  import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'
  import OkrxVue from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/index.vue'
  import XfactorVue from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/XFactors/components/XFactor/index.vue'
  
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
  const infiniteScroll = ref<typeof InfiniteScroll>()
  
  // computed
  const query = computed(() => ({
    okrxable_id: props.okrxableId,
    okrxable_type: props.okrxableType,
    status: 'retired',
    order_by: 'retired_at',
    order_direction: 'desc',
    eager_loads: ['okrxWaypoints', 'okrxEntries']
  }))
  
  // methods
  function refresh() {
    infiniteScroll.value?.reset()
    infiniteScroll.value?.fetch()
  }
  </script>
  