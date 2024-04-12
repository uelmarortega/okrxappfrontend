<template>
    <div class="flex z-0">
        <div>
            <div @click="handleClickEvent" class="node-container rounded mb-3" v-if="!huddle.hide">
                <div :id="`node-${huddle.huddle_id}`" class="node relative shadow-sm  " :class="highlight ? 'highlight-connection' : ''" >
                    <div class="bg-white min-h-[130px] rounded">
                        <div class="p-2">
                            <div class="flex">
                                <div class="text-[10px] font-bold text-black" >
                                    {{  huddle.team_name || huddle.name }}
                                </div>
                                <div class="ml-auto px-2" >
                                    <Options :huddle="huddle"/>
                                </div>
                            </div>
                            <div>
                                <Members :teamMembers="teamMembers" :huddleUsersCount="teamMembersCount" />
                            </div>
                            <div class="mt-1" v-if="teamObservers.length > 0">
                                <div class="text-xs text-gray-400">Observers</div>
                                <Members :teamMembers="teamObservers" :huddleUsersCount="teamObserversCount"/>
                            </div>
                      
                        </div>
                        <div><!-- Scoreboard Display --></div>
                        <ReconnectButton v-if="!localDontShowReconnectButton && clipForReconnect" :huddle="huddle"/>
                    </div> 
                    <div class="absolute top-[29px] right-[-20px] py-1 px-2 bg-white border z-50" v-if="visibleChildTeams.length > 0 " @click="showExpand">
                        <Fa :icon="['fal', 'chevron-right']" class="text-sm" v-if="!huddle.expand"/>
                        <Fa :icon="['fal', 'chevron-left']" class="text-sm" v-else/>
                    </div>
                    <div>
                        <HuddleScoreboardDisplays :huddle="huddle"/>
                    </div>
                </div>

              
            </div>
           
        </div>
        <div class="child-nodes pl-[50px]" v-if="visibleChildTeams.length > 0 && huddle.expand &&  !huddle.hide" :class="{'many-children': visibleChildTeams.length>1}">
            <div class="main-line"></div>
            <div class="flex" :class="getChildItemClass(index, childHuddle)" v-for="(childHuddle, index) in visibleChildTeams" :key="childHuddle.huddle_id">
                <div class="child-item-line"></div>
                <Node :dontShowReconnectButton="localDontShowReconnectButton"  :huddle="childHuddle"/>
            </div>
        </div>
 
    </div>

</template>
<script setup lang="ts">
//npm
import { ref, type PropType, computed, onMounted, watch} from 'vue';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

//related components
import Options from './components/Options.vue'
import Members from './components/Members/index.vue'
import Node from '../Node/index.vue'
import HuddleScoreboardDisplays from './components/HuddleScoreboardDisplays/index.vue'
import ReconnectButton from './components/ReconnectButton.vue'

//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';

const props = defineProps({
    huddle: {
        type: Object as PropType<Huddle>,
        required: true
    },
    dontShowReconnectButton: {
        type: Boolean,
        default: false
    }
})


const counter = ref<any>(0)
const timer = ref<any>(0)
const visibleChildTeams = ref<any>([])

const teamMembers = computed(() => {
    let result:any = []
    props.huddle.huddle_users.filter((i:any) => {
        if(result.length < 5 && i.role !== 'observer'){
            result.push(i)
        }

    })
   
    return result
})

const teamMembersCount = computed(() => {
    let count:any = 0
    props.huddle.huddle_users.filter((i:any) => {
        if(i.role !== 'observer'){
            count++
        }

    })
   
    return count
})

const teamObservers = computed(() => {
    let result:any =[]
    props.huddle.huddle_users.filter((i:any) => {
        if(result.length < 5 && i.role === 'observer'){

            result.push(i)
        }
    })
    return result
})

const teamObserversCount = computed(() => {
    let count:any =0
    props.huddle.huddle_users.filter((i:any) => {
        if(i.role === 'observer'){
            count++
        }

    })
   
    return count
})


const highlight = computed(() => {
    return goalCanvasStore().currentItem && goalCanvasStore().currentItem.huddle_id === props.huddle.huddle_id
})

const clipForReconnect = computed(() => {
    return goalCanvasStore().clipForReconnect
})

const localDontShowReconnectButton = computed(() => {
    return clipForReconnect.value && clipForReconnect.value.huddle_id === props.huddle.huddle_id || props.dontShowReconnectButton
})

function handleClickEvent() {
    counter.value++
    setHighlight()

    goalCanvasStore().currentItem = props.huddle
    
    if(counter.value == 1) {
        timer.value = setTimeout(() => {
            counter.value = 0
        }, 250)

        return
    }

}

function setHighlight(){
    goalCanvasStore().currentItem = props.huddle
}

function getChildItemClass(index:any, huddle:any){
    let first = visibleChildTeams.value.find((i:any) => {return i.hide})
    if(visibleChildTeams.value.length > 1) {
                if(index == 0 || (first && huddle.huddle_id === first.huddle_id)) {
                    return 'first-child'
                } else if(index == visibleChildTeams.value.length - 1) {
                    return 'last-child'
                }
            }
}

function showExpand(){
    props.huddle.expand = !props.huddle.expand
}

watch(() => props.huddle.child_teams.length, () => {
    visibleChildTeams.value = props.huddle.child_teams.sort((a:any,b:any) => a.sort -b.sort)
})
watch(() => props.huddle.child_teams, () => {
    if(goalCanvasStore().clipForReordering && props.huddle.huddle_id === goalCanvasStore().clipForReordering?.parent_id){
        visibleChildTeams.value = props.huddle.child_teams.sort((a:any,b:any) => a.sort -b.sort)
       goalCanvasStore().clipForReordering = null
    }

},{deep: true})
onMounted(() => {
        props.huddle.child_teams.sort((a:any,b:any) => a.sort -b.sort).forEach((item:any, index:any) => {
           // item.hide = false
            setTimeout(() => {
                visibleChildTeams.value.push(item)
            }, 100*(index+1))
        })
})
</script>
<style lang="scss" scoped>
.highlight-connection{
    border: 1px solid #2d8fff !important;
    box-shadow: 0 5px 10px rgba(0,0,0,0.15)!important;
    border-radius: 5px 5px;
    
}
.node{
    width: 300px;
    min-height: 90px;
}
.child-nodes {
    .main-line {
        position: relative;
        &::before {
            content: "";
            position: absolute;
            left: -50px;
            height: 2px;
            background: #b7b7b7;
            width: 30px;
            top: 45px;
        }
    }

    .child-item-line {
        position: relative;
        &::after {
            content: "";
            position: absolute;
            left: -20px;
            height: 2px;
            width: 25px;
            background: #b7b7b7;
            top: 45px;
        }
    }

    &.many-children  > div > {

        .child-item-line {
            position: relative;
            &::before {
                content: "";
                position: absolute;
                left: -20px;
                width: 2px;
                bottom: 0px;
                background: #b7b7b7;
                top: 0px;
            }
            &::after {
                content: "";
                position: absolute;
                left: -20px;
                height: 2px;
                width: 23px;
                background: #b7b7b7;
                top: 45px;
            }
        }
    }

    &.many-children > {
        .first-child > {
            .child-item-line {
                &::before {
                    content: "";
                    position: absolute;
                    left: -20px;
                    width: 2px;
                    bottom: 0px;
                    background: #b7b7b7;
                    top: 45px;
                }
            }
        }
        .last-child > {
            .child-item-line {
                &::before {
                    height: 45px;
                    top: 0px;
                    bottom: initial;
                }
            }
        }
    }
}


</style>