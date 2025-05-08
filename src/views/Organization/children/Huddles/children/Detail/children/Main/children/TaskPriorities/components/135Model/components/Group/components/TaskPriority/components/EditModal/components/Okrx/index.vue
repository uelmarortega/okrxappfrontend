<template>
  <div class="p-5">
    <div class="flex items-center ">
      <img src="@/assets/images/icons/chart-colored.svg" class="w-4 h-4 mr-2" />
      <div class="text-[14px] font-bold dark:text-black-400">OKRx Scoreboards</div>
    </div>
    <div v-if="task!.type === 'power-move'">
      <Okrx v-for="powerMove in powerMovesList" :key="powerMove.okrx.okrx_id" :okrx="powerMove.okrx" :powerMoveId="powerMove.power_move_id" class="pb-3 pt-3"/>
    </div>
    <div class="p-4">
      <Button @click="powerMoves!.show()"  class=" text-primary dark:text-white dark:bg-primary" color="blue" outline><Fa :icon="['fal', 'plus']"/> Add</Button>
    </div>
          <!-- task priority -->
          <ErrorIndicator ref="errorIndicator" v-if="form.errors.any()" :form="form"
        :triggerElId="`${task!.priority}-${huddleUser!.user_id}`" />

    <PowerMoves ref="powerMoves" :form="formTaskPowerMove" :huddleUser="huddleUser!" @submit-okrx-ids="submit" />
  </div>

</template>
<script setup lang="ts">
//npm
import { Button } from 'flowbite-vue'
import { computed, ref, type PropType, nextTick, watch } from 'vue';
//related components
import PowerMoves from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/components/135Model/components/Group/components/Create/components/PowerMoves/index.vue'
import ErrorIndicator from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/components/135Model/components/Group/components/Create/components/ErrorIndicator.vue'
import Okrx from './components/Okrx/index.vue'
//type
import type { TaskPriority } from '@/types/Task/TaskPriority';
import type { HuddleUser } from '@/types/Huddle/HuddleUser';
//store
import { huddleUserStore } from '@/stores/huddle/huddle_user';
import { taskStore } from '@/stores/task/task';
import { powerMoveStore } from '@/stores/power_moves/power_move';


const props = defineProps({
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  },

})

const powerMoves = ref<typeof PowerMoves>()
const errorIndicator = ref<typeof ErrorIndicator>()

const huddleUser = computed(() => {
  return huddleUserStore().entries.find((i: HuddleUser) => i.user_id === props.taskPriority.user_id && i.huddle_id === props.taskPriority.huddle_id)
})

const form = ref(
  new Form({
    type: null,
  })
)

const formTaskPowerMove = ref(
  new Form({
    okrx_ids: []
  })
)

const task = computed(() => {
  return taskStore().entries.find((i: any) => i.task_id === props.taskPriority.task_id)
})

function submit() {
//if type is power-move, call taskStore and trigger okrx selector
if (task.value!.type !== 'power-move') {
  form.value.type = 'power-move'
    taskStore().patch(task.value!.task_id, form.value).catch(() => {
      nextTick(() => {
        errorIndicator.value?.show()
      })
    })
  } 

  if (formTaskPowerMove.value.okrx_ids.length === 0) {
      return;
    }
    formTaskPowerMove.value.okrx_ids.forEach((element:any,index:number) => {
      let powerMoveEntry = powerMovesList.value.find((i:any) => i.okrx_id === element)
      if(powerMoveEntry){
        return
      }
      const formPowerMove = ref(
      new Form({
        task_id: task.value!.task_id,
        okrx_id: element,
        order:index,
        eager_loads: ['okrx','okrx.okrxWaypoints', 'okrx.okrxEntries'],
      })
    )
      powerMoveStore().post(formPowerMove.value).
      catch(() => {
      nextTick(() => {
        errorIndicator.value?.show()
      })
    });
    
    })
    formTaskPowerMove.value.okrx_ids = []

}

const powerMovesList = computed(() =>
  powerMoveStore().entries.filter((i: any) => i.task_id === props.taskPriority.task_id)
)

function fetch() {
  const params: any = {
    task_id: props.taskPriority.task_id,
    eager_loads: ['okrx.okrxWaypoints', 'okrx.okrxEntries'],
  }
  powerMoveStore().get({ params })
}

watch(
  () => [props.taskPriority],
  () => {
    fetch()
  },
  { immediate: true }
)
</script>