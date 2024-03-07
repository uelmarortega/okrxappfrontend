<template>
    <div class="p-3 bg-white rounded-b border-t">
      <div>
        {{ huddle.name }}
      </div>      
      <div v-if="huddleUsers.length > 0" class="text-sm text-slate-400">
        <span> {{huddleUsers.length }} {{ huddleUsers.length === 1 ? 'participant' : 'participants'}}  </span>
      </div>

  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, computed } from 'vue';
//type
import type { Huddle } from '@/types/Huddle/Huddle';


 const props = defineProps({
    huddle: {
        type: Object as PropType<Huddle>,
        required: true
    },
})

const huddleUsers = computed(() => {
    return props.huddle.huddle_users
       
})


</script>