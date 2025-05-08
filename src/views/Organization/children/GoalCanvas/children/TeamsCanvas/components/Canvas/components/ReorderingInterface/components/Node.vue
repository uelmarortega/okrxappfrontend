<template>
    <div :class="highlight ? 'highlight' : ''" class="node relative border shadow-xs rounded-md mb-3 mr-[30px] dark:border-gray-600">
        <div class="p-2">
            <div class="h6 text-black font-bold dark:text-white">
                {{ huddle.team_name || huddle.name }}
            </div>
            <div>
              <MemberListMiniView :teamMembers="teamMembers" :huddleUsersCount="teamMembers.length" />
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, computed, onMounted, ref } from 'vue';
// custom types
import type { Huddle } from '@/types/Huddle/Huddle';
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';
//related component
import MemberListMiniView from '@/views/Organization/children/GoalCanvas/children/TeamsCanvas/components/Canvas/components/Node/components/Members/index.vue'
import type { HuddleUser } from '@/types/Huddle/HuddleUser';

const props = defineProps({
    huddle: {
    type: Object as PropType<Huddle>,
    required: true
    },
})

const teamMembers = ref<any>([])
const highlight = computed(() => {
   return props.huddle.huddle_id === goalCanvasStore().clipForReordering.huddle_id
})


function findNestedHuddle(data:any, huddleId:number){
    data.filter((item:any) => {
        if(item.huddle_id === huddleId){
            if(item.huddle_users.length > 0){
                item.huddle_users.filter((i:HuddleUser) => {
                    if(teamMembers.value.length < 6){
                        teamMembers.value.push(i)
                    }
                })
            }
        }else if(item.child_teams.length > 0){
            findNestedHuddle(item.child_teams, huddleId)
        }
    })
}

onMounted(() => {
    findNestedHuddle(goalCanvasStore().topLevelTeams, props.huddle.huddle_id)
})
</script>
<style lang="scss" scoped>
.node {
    width: 300px;
    min-height: 100px;
    background: white;

    &.highlight{
        border: 3px solid #0BE881!important;
        box-shadow: 0 5px 10px rgba(0,0,0,0.15)!important;
    }
}

.dark .node {
  background: #374151;
}
</style>