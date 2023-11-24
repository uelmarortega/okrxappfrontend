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
      <Create ref="create" :huddle="huddle" />
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">

//npm dependencies
import { ref, computed, onMounted } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

//common components
import Button from '@/components/atomic-design/atoms/Button.vue'
import Kpi from '@/components/atomic-design/atoms/icons/huddle/Kpi.vue'
import Create from './components/Create/index.vue'

//store
import { kpiStore } from '@/stores/kpi/kpi'
import { huddleUserStore } from '@/stores/huddle/huddle_user'

const props = defineProps({
  huddle: {
    type: Object,
    required: true
  }
})

const create: any = ref(null)
const kpiSort = ref(null)
const huddleUsers = computed(() =>
  huddleUserStore().entries.filter((i: any) => i.huddle_id == props.huddle.huddle_id)
)


function createKPI() {
  create.value.show()
}

function fetch() {
  kpiStore().get({
    params: {
      huddle_id: props.huddle.huddle_id,
      user_id: huddleUsers.value[0].user_id,
      eager_loads: ['kpiWaypoints']
    }
  })
    .then((data) => {
      console.log("data kpi fetch:::", data)
    })
}

onMounted(() => {
  fetch()
})


</script>
