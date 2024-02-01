<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal">Reporting Groups</h6>
    <h6 class="mb-6 font-normal text-gray-600 leading-normal">
      Select departments, teams or individuals to be included in the reporting.
    </h6>
    <div>
      <button v-if="isClicked === false" type="button" @click="isClicked = true"
        class="text-sm border border-blue-600 px-2 py-1 text-blue-600 rounded hover:bg-blue-600 hover:text-white transition ease-in duration-75">
        <Fa :icon="['fal', 'plus']" size="sm" />
        Add
      </button>
      <div v-if="props.form.reporters.length">
        <VReporter v-for="reporters in props.form.reporters.sort(
          (a: Reporter, b: Reporter) => a.sort - b.sort
        )" :reporters="reporters" :key="reporters.sort" @remove="handleRemove" @moveUp="sortUp" @moveDown="sortDown" />
      </div>
      <Groups class="mt-5" v-if="isClicked || form.reporters.length" :form="form" @selected="handleSelected" />
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import Groups from './components/Groups.vue'
import VReporter from './components/Reporter.vue'

//vue
import { ref, onMounted } from 'vue'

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
const sort = ref(1)

function handleSelected(reporter: Reporter) {
  if (props.form.errors.has('reporters')) {
    props.form.errors.clear('reporters')
  }

  if (reporter.reporter_id !== null && isAlreadyAdded(reporter)) {
    return
  }
  
  props.form.reporters.push({ ...reporter, sort: sort.value++ })
}

function handleRemove(reporter: Reporter) {
  props.form.reporters = props.form.reporters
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
    props.form.reporters = props.form.reporters.map((item: Reporter) => {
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
    props.form.participants.reporters = props.form.participants.reporters.map((item: Reporter) => {
      if (sort === item.sort) {
        return { ...item, sort: sort - 1 }
      } else if (item.reporter_id === reporter.reporter_id) {
        return { ...item, sort }
      }
      return item
    })
  }
}

function isAlreadyAdded(reporter: Reporter) {
  if (props.form.reporters.find((current_reporter: Reporter) => current_reporter.reporter_id === reporter.reporter_id && current_reporter.reporter_type === reporter.reporter_type)) {
    return true
  }

  return false
}

onMounted(() => {
  if (props.form.reporters.length) {
    isClicked.value = true
  }
})
</script>
