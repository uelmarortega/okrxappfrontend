<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal dark:text-white">Reporting Groups</h6>
    <h6 class="mb-6 font-normal text-gray-600 leading-normal dark:text-black-400">
      Select departments, teams or individuals to be included in the reporting.
    </h6>
    <div>
      <button v-if="isClicked === false" type="button" @click="isClicked = true"
        class="text-sm border border-blue-600 px-2 py-1 text-indigo-600 rounded hover:bg-blue-600 hover:text-white transition ease-in dark:border-gray-600 dark:text-black-400 dark:hover:text-white dark:hover:border-white">
        <Fa :icon="['fal', 'plus']" size="sm" class="dark:text-black-400" />
        Add
      </button>
      <div v-if="selected_reporters.length">
        <Draggable 
          class="relative min-h-[20px]"
          :list="sortedReporters"
          handleButtonTop="12px"
          @sorted="handleSorted" 
          identifier-field="reporter_id">
          <template v-slot:body="{ item }">
            <VReporter :reporters="item" :key="item.reporter_id" @remove="handleRemove" @moveUp="sortUp" @moveDown="sortDown" />
          </template>
        </Draggable>
      </div>
      <Groups class="mt-5" v-if="isClicked || form.reporters.length" :form="form" @selected="handleSelected" />
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import Groups from './components/Groups.vue'
import VReporter from './components/Reporter.vue'
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

//vue
import { ref, computed, onMounted, watch, inject } from 'vue'

interface Reporter {
  children?: Array<Reporter>
  name?: string
  reporter?: any
  reporter_id: number
  reporter_type: string
  sort: number
}

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const isClicked = ref(false)
const { selected_reporters, sort } = inject<any>('report_out')

const sortedReporters = computed(() => {
  if (selected_reporters.value) {
    return [...selected_reporters.value].sort((a, b) => a.sort - b.sort);
  }

  return []
})

function handleSelected(reporter: Reporter) {
  if (props.form.errors.has('reporters')) {
    props.form.errors.clear('reporters')
  }

  if (reporter.reporter_id !== null && isAlreadyAdded(reporter)) {
    return
  }
  
  selected_reporters.value.push({ ...reporter, sort: sort.value++ })
}

function handleRemove(reporter: Reporter) {
  selected_reporters.value = selected_reporters.value
    .filter((r: Reporter) => {
      if (r.reporter_id === null) {
        return r.name !== reporter.name
      }

      return r.reporter_id !== reporter.reporter_id
    })
    .map((reporter: Reporter, index: number) => {
      return { ...reporter, sort: index + 1 }
    })
  sort.value--
}

function sortUp(reporter: Reporter) {
  let sort = reporter.sort - 1
  if (sort >= 1) {
    selected_reporters.value = selected_reporters.value.map((item: Reporter) => {
      if (sort === item.sort) {
        return { ...item, sort: sort + 1 }
      } else if (item.reporter_id === reporter.reporter_id) {
        return { ...item, sort }
      }
      return item
    })
  }
}

function sortDown(reporter: Reporter) {
  let sort = reporter.sort + 1
  if (sort >= 1) {
    selected_reporters.value = selected_reporters.value.map((item: Reporter) => {
      if (sort === item.sort) {
        return { ...item, sort: sort - 1 }
      } else if (item.reporter_id === reporter.reporter_id) {
        return { ...item, sort }
      }
      return item
    })
  }
}

function handleSorted(reporters: Array<Reporter>) {
  selected_reporters.value = reporters.map((item: Reporter, index: number) => {
    let temp = Object.assign({}, item)
    temp.sort = index + 1
    return temp
  })
}

function isAlreadyAdded(reporter: Reporter) {
  if (selected_reporters.value.find((current_reporter: Reporter) => current_reporter.reporter_id === reporter.reporter_id && current_reporter.reporter_type === reporter.reporter_type)) {
    return true
  }

  return false
}

function removeReporterKey(obj: { [key: string]: any }): { [key: string]: any } {
  const newObj: { [key: string]: any } = {};
  for (const key in obj) {
    if (key === 'reporter') {
      continue;
    }
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      newObj[key] = removeReporterKey(obj[key]);
    } else {
      newObj[key] = obj[key];
    }
  }
  return newObj;
}

watch(
  selected_reporters,
  (new_reporter) => {
    props.form.reporters = new_reporter.length ? new_reporter.map((obj: Reporter) => removeReporterKey(obj)) : []
  },
  { deep: true }
)

onMounted(() => {
  if (props.form.reporters.length) {
    isClicked.value = true
  }
})
</script>
