<template>
  <div>
    <div class="flex">
      <Button type="button" @click="setType('huddle')" :color="scheduleableType == 'huddle' ? 'default' : 'light'"
        class="btn border mr-2 dark:focus:ring-0">Huddle</Button>
      <Button type="button" @click="setType('one_on_one')" :color="scheduleableType == 'one_on_one' ? 'default' : 'light'"
        class="btn border mr-2 dark:focus:ring-0">
        1:1 Meeting</Button>
      <Button type="button" @click="setType('retrospective')"
      :color="scheduleableType == 'retrospective' ? 'default' : 'light'" class="btn border mr-2 dark:focus:ring-0">
        Retrospective</Button>
      <Button type="button" @click="setType('win_win_report')"
      :color="scheduleableType == 'win_win_report' ? 'default' : 'light'" class="btn border mr-2 dark:focus:ring-0">
        WIN:WIN Agreement</Button>
    </div>

    <div class="mt-3">
      <MeetingInputs :form="form" :participants="participants" />
    </div>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { computed } from 'vue'
import { Button } from 'flowbite-vue'

//relative components
import MeetingInputs from './components/MeetingInputs/index.vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  },
  participants: {
    type: Object,
    required: true
  }
})

const scheduleableType = computed(() => {
  return props.form.scheduleable_type
})

function setType(type: any) {
  return (props.form.scheduleable_type = type)
}
</script>
