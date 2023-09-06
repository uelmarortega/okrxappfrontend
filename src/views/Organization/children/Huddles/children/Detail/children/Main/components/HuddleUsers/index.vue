<template>
  <div>
    <Members class="mb-7" :huddle-users="huddleUsers"/>
    <Observers :huddle-users="huddleUsers"/>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';

// store
import { huddleUserStore } from '@/stores/huddle/huddle_user';

// relative components
import Members from './components/Members.vue';
import Observers from './components/Observers.vue';

const props = defineProps({
  huddle: {
    type: Object,
    required: true
  }
})

// computed
const huddleUsers: any = computed(() => huddleUserStore().entries.filter((i: any) => i.huddle_id == props.huddle.huddle_id))
</script>