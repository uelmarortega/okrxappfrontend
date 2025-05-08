<template>
  <div class="flex items-center px-1 py-2 rounded group hover:bg-gray-100 dark:hover:bg-black-800">
    <div class="mr-3">
      <div class="rounded bg-gray-200 text-gray-500 px-2 py-1 whitespace-nowrap dark:bg-black-600 dark:border-gray-600 dark:text-white">
        {{ reporterTypeName ?? 'Custom Team' }}
      </div>
    </div>

    <div v-if="reporters.reporter_type === 'user'" class="">
      <div class="flex gap-x-2">
        <UserAvatar class="rounded-full" :size="32" :user="reporters.reporter" />
        <div>
          <p class="text-base font-normal leading-normal text-gray-900 dark:text-white">
            {{ reporters.reporter.profile?.full_name }}
          </p>
          <p class="text-sm font-normal leading-normal text-gray-600 dark:text-black-400">
            {{ reporters.reporter.profile?.role }}
          </p>
        </div>
      </div>
    </div>

    <div v-if="reporters.reporter_type === 'huddle' || reporters.reporter_type === 'department'" class="dark:text-white">
      {{ reporters.reporter.name }}
    </div>

    <div v-if="reporters.reporter_type === null" class="dark:text-white">
      {{ reporters.name }}
    </div>

    <div class="ml-auto opacity-0 group-hover:opacity-100 flex items-center gap-x-2">
      <button type="button" v-if="reporters.reporter_type !== 'user'" @click="isAddingAChild = true"
        class="bg-gray-200 rounded px-2.5 py-1.5 hover:bg-gray-300">
        <Fa :icon="['fal', 'plus']" size="xs" />
      </button>
      <button type="button" @click="$emit('remove', reporters)"
        class="bg-gray-200 rounded px-2.5 py-1.5 hover:bg-gray-300 dark:bg-black-600">
        <Fa :icon="['fal', 'trash-alt']" size="xs" class="dark:text-black-400" />
      </button>
      <div class="px-1 dark:text-black-400">
        <button type="button" @click="$emit('moveUp', reporters)" class="block p-0 leading-none">
          <Fa :icon="['fal', 'angle-up']" />
        </button>
        <button type="button" @click="$emit('moveDown', reporters)" class="block p-0 leading-none">
          <Fa :icon="['fal', 'angle-down']" />
        </button>
      </div>
    </div>
  </div>
  <div class="pl-[30px] mt-2">
    <div v-if="reporters.children?.length">
      <Draggable class="relative min-h-[20px]" handleButtonTop="12px" :list="sortedChildren" @sorted="handleSorted" identifier-field="reporter_id">
        <template v-slot:body="{ item, index }">
          <div
            class="relative before:absolute before:-left-[15px] before:-top-[10px] before:h-[calc(100%+10px)] before:w-[1px] before:bg-gray-300 after:absolute after:-left-[15px] after:top-[25px] after:h-[1px] after:w-5 after:bg-gray-300 dark:before:bg-gray-600 dark:after:bg-gray-600"
            :class="[index == reporters.children.length - 1 ? 'before:h-[calc(10px+25px)]' : '']">
            <Reporter :reporters="item" @remove="handleRemove" @moveDown="handleMoveDown" @moveUp="handleMoveUp"/>
          </div>
        </template>
      </Draggable>
    </div>
    <Groups class="mt-1" v-if="isAddingAChild" :except="reporters.reporter_type" :exclude-user-ids="reporters.children?.map(r => r.reporter_id)" @selected="handleSelected" />
  </div>
</template>

<script setup lang="ts">
//components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Groups from './Groups.vue'
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

//vue
import { computed, ref, type PropType } from 'vue'

interface Reporter {
  children?: Array<Reporter>
  name?: string
  reporter?: any
  reporter_id: number
  reporter_type: string
  sort: number
}

const props = defineProps({
  reporters: {
    type: Object as PropType<Reporter>,
    required: true
  }
})

defineEmits(['moveUp', 'moveDown', 'remove'])

const isAddingAChild = ref(false)
const reporterTypeName = computed(() => {
  let name: any = {
    user: 'Team Member',
    huddle: 'Huddle',
    department: 'Department',
    custom_team: 'Custom Team'
  }

  return name[props.reporters.reporter_type]
})

const sortedChildren = computed(() => {
  if (props.reporters.children) {
    return [...props.reporters.children].sort((a, b) => a.sort - b.sort);
  }

  return []
})

function handleSelected(reporter: any) {
  if (!props.reporters.children?.find((current_reporter: Reporter) => current_reporter.reporter_id === reporter.reporter_id && current_reporter.reporter_type === reporter.reporter_type)) {
    props.reporters.children?.push({...reporter, sort: props.reporters.children.length + 1})
    isAddingAChild.value = false
  }
}

function handleRemove(child_reporter: any) {
  props.reporters.children = props.reporters.children?.filter(
    (child) => child.reporter_id !== child_reporter.reporter_id
  )
}

function handleMoveUp(reporter: Reporter) {
  let sort = reporter.sort - 1
  if (sort >= 1) {
    props.reporters.children = props.reporters.children?.map((item: Reporter) => {
      let temp = Object.assign({}, item)
      if (sort === item.sort) {
        temp.sort = sort + 1
        return temp
      } else if (item.reporter_id === reporter.reporter_id) {
        temp.sort = sort
        return temp
      }
      return item
    })
  }
}

function handleMoveDown(reporter: Reporter) {
  let sort = reporter.sort + 1
  if (sort >= 1) {
    props.reporters.children = props.reporters.children?.map((item: Reporter) => {
      let temp = Object.assign({}, item)
      if (sort === item.sort) {
        temp.sort = sort - 1
        return temp
      } else if (item.reporter_id === reporter.reporter_id) {
        temp.sort = sort
        return temp
      }
      return item
    })
  }
}

function handleSorted(child_reporters: Array<Reporter>) {
  props.reporters.children = child_reporters.map((item: Reporter, index: number) => {
    let temp = Object.assign({}, item)
    temp.sort = index + 1
    return temp
  })
}
</script>
