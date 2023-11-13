<template>
  <div>
    <PerfectScrollbar class="!absolute w-full h-full pb-[300px]">
      <div class="h-full flex flex-col">
        <div class="my-auto text-center">
          <Kpi :is-active="true" class="!relative mb-20" width="100" />
          <div>
            Key Performance Indicators
          </div>
          <div class="text-muted text-sm">
            Data metrics that can be measured and reported in a table or graphical format.
          </div>
          <div class="my-3">
            <Button size="sm" variant="primary" @click="createKPI"> + Add KPI </Button>
          </div>
        </div>
      </div>
      <Create ref="create" />
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">

//npm dependencies
import { ref } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

//common components
import Button from '@/components/atomic-design/atoms/Button.vue'
import Kpi from '@/components/atomic-design/atoms/icons/huddle/Kpi.vue'
import Create from './components/Create/index.vue'

const create: any = ref(null)

function createKPI() {
  create.value.show()
}

</script>
