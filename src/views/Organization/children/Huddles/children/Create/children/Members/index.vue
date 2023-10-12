<template>
  <div class="">
    <h6 class="font-normal text-gray-900">Members</h6>
    <h6 class="font-normal text-gray-600 mb-2">Main Participants of the huddle</h6>
    <MemberList v-model="form.members" />
  </div>
</template>

<script setup>
import MemberList from './components/MemberList.vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})
</script>
