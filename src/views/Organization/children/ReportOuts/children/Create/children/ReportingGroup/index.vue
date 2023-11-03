<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal">Reporting Groups</h6>
    <h6 class="mb-6 font-normal text-gray-600 leading-normal">
      Select departments, teams or individuals to be included in the reporting.
    </h6>
    <div>
      <button
        v-if="isClicked === false"
        type="button"
        @click="isClicked = true"
        class="text-sm border border-blue-600 px-2 py-1 text-blue-600 rounded hover:bg-blue-600 hover:text-white transition ease-in duration-75"
      >
        <Fa :icon="['fal', 'plus']" size="sm" />
        Add
      </button>
      <Reporter
        v-if="props.form.participants.reporters.length"
        v-for="reporters in props.form.participants.reporters.sort(
          (a: Reporter, b: Reporter) => a.sort - b.sort
        )"
        :reporters="reporters"
        :key="reporters.sort"
        @remove="handleRemove"
        @moveup="sortUp"
        @movedown="sortDown"
      />
      <Groups v-if="isClicked" :form="form" @selected="handleSelected" />
    </div>
  </div>
</template>

<script setup lang="ts">
//components
import Groups from './components/Groups.vue'
import Reporter from './components/Reporter.vue'

//vue
import { ref } from 'vue'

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
  props.form.participants.reporters.push({ ...reporter, sort: sort.value++ })
  console.log(props.form.participants.reporters)
}

function handleRemove(reporter: Reporter) {
  console.log('remove', reporter)
  props.form.participants.reporters = props.form.participants.reporters.filter((r: Reporter) => {
    if (r.reporter_type !== reporter.reporter_type) {
      return false
    }

    return r.reporter_id !== reporter.reporter_id
  })
}

function sortUp(reporter: Reporter) {
  let sort = reporter.sort - 1
  if (sort >= 1) {
    props.form.participants.reporters = props.form.participants.reporters.map((item: Reporter) => {
      if (sort === item.sort) {
        return { ...item, sort: sort + 1 }
      } else if (item.reporter_id === reporter.reporter_id) {
        return { ...item, sort }
      }
      return item
    })
  }

  console.log('resort', props.form.participants.reporters)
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

  console.log('resort down', props.form.participants.reporters)
}
</script>
