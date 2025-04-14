<template>
  <div class="flex items-center px-1 py-2 rounded group hover:bg-gray-100 dark:hover:bg-black-800">
    <div class="mr-3">
      <div class="rounded bg-gray-200 text-gray-500 px-2 py-1 whitespace-nowrap  dark:bg-black-600 dark:border-gray-600 dark:text-white">
        {{ reporterTypeName }}
      </div>
    </div>

    <div v-if="reporters.reporter_type === 'user'" class="">
      <div class="flex gap-x-2">
        <UserAvatar class="rounded-full" :size="32" :user="reporters.user" />
        <div>
          <p class="text-base font-normal leading-normal text-gray-900 dark:text-white">
            {{ reporters.user.profile?.full_name }}
          </p>
          <p class="text-sm font-normal leading-normal text-gray-600 dark:text-black-400">
            {{ reporters.user.profile?.role }}
          </p>
        </div>
      </div>
    </div>

    <div v-if="reporters.reporter_type === 'huddle'" class="dark:text-white">
      {{ reporters.huddle.name }}
    </div>

    <div v-if="reporters.reporter_type === 'department'" class="dark:text-white">
      {{ reporters.department.name }}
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
            :class="[index == reporters.children?.length - 1 ? 'before:h-[calc(10px+25px)]' : '']">
            <Reporter :reporters="item" :key="item.reporter_id" @remove="handleRemove" @move-up="handleMoveUp" @move-down="handleMoveDown" />
          </div>
        </template>
      </Draggable>
    </div>
    <Groups v-if="isAddingAChild" :except="reporters.reporter_type" @selected="handleSelected" />
  </div>
</template>

<script setup lang="ts">
//components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Groups from './Groups.vue'
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

//vue
import { computed, ref, type PropType } from 'vue'

//store
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter'

//types
import type { ReportOutReporter } from '@/types/ReportOut/ReportOutReporter';
interface children {
  children?: Array<ReportOutReporter>
}
type ReporterType = ReportOutReporter & children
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
    type: Object as PropType<ReporterType>,
    required: true
  }
})

defineEmits(['remove', 'moveUp', 'moveDown'])

const isAddingAChild = ref(false)
const reporterTypeName = computed(() => {
  let name: any = {
    user: 'Team Member',
    huddle: 'Huddle',
    department: 'Department',
    null: 'Custom Team'
  }

  return name[props.reporters.reporter_type]
})

const sortedChildren = computed(() => {
  if (props.reporters.children) {
    return [...props.reporters.children].sort((a, b) => a.order - b.order);
  }

  return []
})

function handleSelected(new_reporter: Reporter) {
  if (props.reporters.children?.find((current_reporter: ReporterType) => current_reporter.reporter_id === new_reporter.reporter_id && current_reporter.reporter_type === new_reporter.reporter_type)) {
    return
  }

  let new_child_reporter = {
    ...new_reporter,
    parent_id: props.reporters.report_out_reporter_id,
    report_out_id: props.reporters.report_out_id,
    order: props.reporters.children ? props.reporters.children.length + 1 : 0,
    eager_loads: ['reporter', 'reporterChildren.reporter']
  }

  reportOutReporterStore()
    .post(
      new Form(new_child_reporter)
    )
    .then((result: any) => {
      props.reporters.children?.push({ ...result })
      toast.success('Reporter Added.', {
        position: 'top-right',
      })
    })
    .catch(error => console.error(error))

  isAddingAChild.value = false
}

function handleRemove(child_reporter: ReporterType) {
  Swal.fire({
    title: `Remove ${message(child_reporter)}`,
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    showConfirmButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    allowOutsideClick: () => !Swal.isLoading()
  }).then((action) => {
    if (action.isConfirmed) {
      reportOutReporterStore()
        .delete(child_reporter.report_out_reporter_id)
        .then(() => {
          props.reporters.children = props.reporters.children?.filter((r: ReportOutReporter) => {
            return r.report_out_reporter_id !== child_reporter.report_out_reporter_id
          })
            .map((reporter: ReportOutReporter, index: number) => {
              return { ...reporter, sort: index + 1 }
            })

          toast.success('Reporter successfully removed.', {
            position: 'top-right',
          })
        })
        .catch(error => console.error(error))
      Swal.close()
    }
  })
}

function handleMoveUp(reporter: ReportOutReporter) {
  let order = reporter.order - 1
  if (order >= 1 && props.reporters.children) {
    let re_sorted = props.reporters.children.map((item: ReportOutReporter) => {
      if (order === item.order) {
        return { ...item, order: order + 1 }
      } else if (item.report_out_reporter_id === reporter.report_out_reporter_id) {
        return { ...item, order }
      }
      return item
    })

    saveSortedReporters(re_sorted)
  }
}

function handleMoveDown(reporter: ReportOutReporter) {
  let order = reporter.order + 1
  if (order >= 1 && props.reporters.children) {
    let re_sorted = props.reporters.children.map((item: ReportOutReporter) => {
      if (order === item.order) {
        return { ...item, order: order - 1 }
      } else if (item.report_out_reporter_id === reporter.report_out_reporter_id) {
        return { ...item, order }
      }
      return item
    })

    saveSortedReporters(re_sorted)
  }
}

function handleSorted(child_reporters: Array<ReporterType>) {
  let re_sorted = child_reporters.map((item: ReportOutReporter, index: number) => {
    let temp = Object.assign({}, item)
    temp.order = index + 1
    return temp
  })

  saveSortedReporters(re_sorted)
}

function saveSortedReporters(re_sorted: Array<ReportOutReporter>) {
  reportOutReporterStore().sort({
      sort_data: re_sorted
    }).then(() => {
      toast.success('Sorting successful!', {
        position: 'top-right',
      })
      props.reporters.children = re_sorted
    })
    .catch(() => {
      toast.error('Sorting failed. Please try again.', {
        position: 'top-right',
      })
    })
}

function message(reporter: ReportOutReporter) {
  if (reporter.reporter_type === 'user') {
    return reporter.user.profile?.full_name
  }

  if (reporter.reporter_type === 'huddle') {
    return reporter.huddle.name
  }

  if (reporter.reporter_type === 'department') {
    return reporter.department.name
  }

  return reporter.name
}
</script>
