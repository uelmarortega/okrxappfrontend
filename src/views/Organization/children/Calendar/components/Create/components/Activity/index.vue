<template>
  <div>
    <div class="flex">
      <Button
        type="button"
        @click="setType('huddle')"
        :outline="scheduleableType == 'huddle' ? false : true"
        class="btn border mr-2"
        >Huddle</Button
      >
      <Button
        type="button"
        @click="setType('one_on_one')"
        :outline="scheduleableType == 'one_on_one' ? false : true"
        class="btn border mr-2"
      >
        1:1 Meeting</Button
      >
      <Button
        type="button"
        @click="setType('retrospective')"
        :outline="scheduleableType == 'retrospective' ? false : true"
        class="btn border mr-2"
      >
        Retrospective</Button
      >
      <Button
        type="button"
        @click="setType('win_win_report')"
        :outline="scheduleableType == 'win_win_report' ? false : true"
        class="btn border mr-2"
      >
        WIN:WIN Agreement</Button
      >
    </div>

    <div class="mt-3">
      <MeetingInputs :form="form" :participants="participants" />
    </div>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, onMounted } from 'vue'
import { Button, Spinner } from 'flowbite-vue'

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

function setType(type) {
  return (props.form.scheduleable_type = type)
}
</script>
