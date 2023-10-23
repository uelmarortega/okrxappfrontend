<template>
  <div>
    <Huddle v-if="form.scheduleable_type == 'huddle'" :form="form" :participants="participants" />
    <Retrospective
      v-if="form.scheduleable_type == 'retrospective'"
      :form="form"
      :participants="participants"
    />
    <OneOnOne
      v-if="form.scheduleable_type == 'one_on_one'"
      :form="form"
      :participants="participants"
    />
    <WinWinReport
      v-if="form.scheduleable_type == 'win_win_report'"
      :form="form"
      :participants="participants"
    />
  </div>
</template>

<script setup lang="ts">
//relative components
import Huddle from './components/Huddle/index.vue'
import Retrospective from './components/Retrospective/index.vue'
import OneOnOne from './components/OneOnOne/index.vue'
import WinWinReport from './components/WinWinReport/index.vue'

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
</script>
