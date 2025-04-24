<template>
    <div class="mb-2 team-container ">
        <div class="flex pb-1 w-full ">
            <div class="main-line pt-2 h-100 flex mr-2" :class="(huddle.child_teams.length > 0 ? 'has-children ' : '') + (expanded ? 'expanded' : '')">
                <div @click="expand" :class="huddle.child_teams.length > 0 ? 'point-this' : ''" class="expandbox bg-white border rounded dark:bg-black-700 dark:border-gray-600 dark:text-white">
                    {{!expanded && huddle.child_teams.length > 0 ? '+' : '-'}}
                </div>
                <div  @click="check" class="point-this checkbox border bg-light rounded dark:bg-black-600 dark:border-gray-600">
                    <Spinner color="purple" v-if="loading"></Spinner>
                    <Fa :icon="['fas', 'check']" class="text-green-400" v-if="!huddle.hide"/>
                </div>
            </div>
            <div @click="setHighlight" class="point-this team-item px-2 py-2 rounded text-nowrap dark:text-black-400" :class="highlight ? 'border border-green-400' : ''">
                {{huddle.team_name}}
            </div>
        </div>
        <div class="child-teams pl-6" v-if="expanded">
            <div class="child-team" :class="index == huddle.child_teams.length -1 ? 'last-child' : ''" v-for="(team, index) in huddle.child_teams" :key="team.huddle_id" >
                <team-item :huddle="team"/>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType, ref, nextTick} from 'vue';
import { Spinner } from 'flowbite-vue'

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';

const props = defineProps({
    huddle: {
        type: Object as PropType<Huddle>,
        required: true
    },
})

const loading = ref(false)

const unickZoom = computed(() => {
    return goalCanvasStore().unickZoom
})

const expanded = computed(() => {
    return props.huddle.expand
})

const highlight = computed(() => {
    return goalCanvasStore().currentItem && goalCanvasStore().currentItem.huddle_id === props.huddle.huddle_id
})


function expand(){
    props.huddle.expand = !props.huddle.expand
}

function setHighlight(){
    goalCanvasStore().currentItem = props.huddle
    nextTick(() =>{
        unickZoom.value.toCenter(`#node-${props.huddle.huddle_id}`,false, 200)
    })
}

function check(){
    props.huddle.hide = !props.huddle.hide
}
</script>
<style lang="scss" scoped>
.team-container {
    .team-item {
        &:hover {
            box-shadow: 0 0.125rem 0.25rem 0 rgba(58, 59, 69, 0.2) !important;
            border: 1px solid var(--light);
        }

        .dark &:hover {
          border-color: #787E95;
        }
    }
    .child-teams {
        .child-team {
            position: relative;
            &::before {
                content: "";
                position: absolute;
                border-left: 1px dashed #cfcfcf;
                top: -5px;
                left: -15px;
                bottom: 0px;
            }
            &::after {
                content: "";
                position: absolute;
                left: -15px;
                border-top: 1px dashed #cfcfcf;
                top: 18px;
                width: 20px;
            }

            .dark &::before {
              border-left-color: #787E95;
            }

            .dark &::after {
              border-left-color: #787E95;
            }

            &.last-child {
                &::before {
                    bottom: initial!important;
                    height: 20px;
                }
            }
        }
    }

    > div > .main-line {
        position: relative;
        height: 100%;

        .expandbox {
            vertical-align: top;
            height: 20px;
            width: 20px;
            line-height: 1;
            text-align: center;
            margin-right: 13px;
            position: relative;
            user-select: none;
            z-index: 1;
            padding-top: 2px!important;

            &::after {
                content: '';
                position: absolute;
                border-top: 1px dashed #cfcfcf;
                width: 10px;
                top: 50%;
                left: 115%;
            }

            .dark &::after {
              border-left-color: #787E95;
            }
        }
        .checkbox {
            vertical-align: top;
            height: 20px;
            width: 20px;
            font-size: 9px;
            text-align: center;
            line-height: 2;
            padding-top: 1px;
            user-select: none;
        }

        &.expanded.has-children {
            &::before {
                content: "";
                position: absolute;
                border-left: 1px dashed #cfcfcf;
                bottom: -10px;
                top: 10px;
                left: 9px;
            }

            .dark &::before {
              border-left-color: #787E95;
            }
        }
    }
}
</style>