<template>
  <div v-if="isLoaded">
    <router-view :huddle="huddle"/>
    <VideoRoom :video-roomable-id="huddle.huddle_id" video-roomable-type="huddle" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref } from "vue";
import { useRoute } from "vue-router";

// stores
import { huddleStore } from "@/stores/huddle/huddle";

// common components
import VideoRoom from '@/components/atomic-design/organisms/VideoRoom/index.vue'
const route = useRoute()
const huddle = computed(() => huddleStore().entries.find( (i: any) => i.huddle_id == route.params.huddle_id) )
const isLoaded = ref(false)

const fetch = () => {
  huddleStore().find(route.params.huddle_id.toString(), {
    eager_loads: [
      'huddleUsers.user.profile'
    ],
  })
  .then(() => {
    isLoaded.value = true
  })
}

onMounted(async () => {
  huddleStore().listen(route.params.huddle_id.toString())
  fetch()
})
</script>