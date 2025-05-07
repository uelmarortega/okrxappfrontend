<template>
   <div class="flex items-center" v-if="huddle">
        <div>
            <HuddleMembersAvatar :huddle-users="huddleUsers"/>
        </div>
        <div class="ml-2">
            <div class="line-clamp-1 text-[13px] text-gray-600 dark:text-white">
                {{huddle.name}}
            </div>
            <div class="text-sm text-gray-500 line-clamp-1 dark:text-black-400" v-if="huddleUsers">
                 {{huddleUsers.length}} team member(s)
            </div>
        </div>
   </div>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType} from 'vue';

//related components
import HuddleMembersAvatar from './HuddleMembersAvatar.vue';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

//store
import { huddleUserStore } from '@/stores/huddle/huddle_user'

const props = defineProps({
    huddle: {
        type: Object as PropType<Huddle>,
        required: true
    },
})
const huddleUsers = computed(() => {
    return huddleUserStore().entries.filter((i) => i.huddle_id === props.huddle.huddle_id)
})


</script>