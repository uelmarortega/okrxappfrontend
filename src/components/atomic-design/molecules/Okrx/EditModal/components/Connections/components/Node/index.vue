<template>
    <div class="flex">
        <div class="mb-3">
            <div :id="`scoreboard-node-${okrx.okrx_id}`" class="relative border-b shadow-xs rounded flex flex-col w-[300px] min-h-[80px] bg-white pb-[15px] p" @mouseover="openOptions"  @mouseleave="closeOption">
                <div class="my-auto p-4">
                    <div class="text-[14px] text-gray-700 font-bold mb-2">
                        {{ okrx.xfactor_statement ?? okrx.objective_statement }}
                    </div>
                    <Owner :okrx="okrx"/>
                </div>
                <ProgressBar :okrx="okrx"/>
                <div class="h-4 absolute options w-[100.6%]" >
                     <Options v-if="showOptions" :okrx="okrx" @add-contributor="addContributingGoal" @clicked-options="closeRemoveModal"/>
                </div>
                <div class="add-reciever absolute left-0 top-[50%] transform translate-x-[-50%] translate-y-[-50%]">
                    <button
                        class="bg-white rounded-[50%] border border-gray-300 flex justify-center"
                        v-tippy="'Show Recipient'"
                        v-if="isShowExpandRecipient"
                        @click="expandRecipient"
                    >
                        <Fa :icon="['fal', 'chevron-left']" class="px-[8px] py-[7px] text-primary"/>
                    </button>
                    <button
                        class="bg-white rounded-[50%] border border-gray-300 flex justify-center"
                        v-tippy="'Add Recipient'"
                        v-else-if="!isAddingRecipient && okrx.recipient_count == 0"
                        @click="addRecipientGoal"
                    >
                        <Fa :icon="['fal', 'plus']" class="px-[8px] py-[7px] text-primary"/>
                    </button>
                </div>
                <div class="add-contributor absolute right-0 top-[50%] transform translate-x-[50%] translate-y-[-50%]">
                    <button
                        class="bg-white rounded-[50%] border border-gray-300 flex justify-center"
                        v-tippy="'Add Contributor'"
                        v-if="okrx.contributors_count === 0 && !isAddingContributor"
                        @click="addContributingGoal"
                    >
                        <Fa :icon="['fal', 'plus']" class="px-[8px] py-[7px] text-primary"/>
                    </button>
                    <button
                        class="bg-white rounded-[50%] border border-gray-300 flex justify-center"
                        v-tippy="'Show Contributors'"
                        v-if="isShowExpandContributors"
                        @click="expandContributors"
                    >
                        <Fa :icon="['fal', 'chevron-right']" class="px-[8px] py-[7px] text-primary"/>
                    </button>
                </div>
 

            </div>      
        </div>
        <div v-if="contributors.length > 0 || isAddingContributor && !isRecipient" class="child-nodes" :class="(contributors.length > 1 || (contributors.length > 0 && isAddingContributor)) ? 'many-children' : ''">
        <div class="main-line">
            <div class="receiver"></div>
        </div>
        <div class="flex first-child" v-if="isAddingContributor">
                <div class="child-item-line">
                    <div class="contributor"></div>
                </div>
                <AddNode ref="add-child-node" :okrx="addingContributor"/>
        </div>
        <div class="flex" :class="getChildNodeClass(index)" v-for="(scoreboard, index) in contributors" :key="scoreboard.okrx_id">
            <div class="child-item-line">
                <div class="contributor"></div>
            </div>
            <Node :okrx="scoreboard"/>
        </div>
        </div>
    </div>
</template>
<script setup lang="ts">
//npm
import { computed, nextTick, type PropType, ref} from 'vue';

// types
import type { Okrx } from '@/types/Okrx/Okrx'

//related components
import Owner from './components/Owner/index.vue'
import ProgressBar from './components/ProgressBar/index.vue'
import AddNode from '../AddNode/index.vue'
import Node from '../Node/index.vue'
import Options from './components/Options.vue'

//store
import { okrxStore } from '@/stores/okrx/okrx';
import { contributingScoreboardStore } from '@/stores/okrx/contributing_scoreboard';



const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  isStartingPoint: {
            type: Boolean,
            default:false
        },
        isRecipient: {
            type: Boolean,
        },
})

const showOptions:any = ref(false)
const isClickOptions:any = ref(false)

const unickZoom = computed(() => {
    return contributingScoreboardStore().unick_zoom
})

const contributors = computed(() => {
    return okrxStore().entries.filter(i => {
                return i.recipient_id === props.okrx?.okrx_id
            })
})

const addingRecipient = computed(() => {
    return contributingScoreboardStore().adding_recipient
})

const addingContributor = computed(() => {
    return contributingScoreboardStore().adding_contributor
})


const recipient = computed(() => {
  return okrxStore().entries.find((i) => i.okrx_id === props.okrx?.recipient_id)
})

const isShowExpandRecipient = computed(() => {
    return (!recipient.value || props.isStartingPoint) && props.okrx?.recipient_count > 0
})

const isShowExpandContributors = computed(() => {
    // @ts-ignore
    return props.okrx.contributors_count > 0 && !props.okrx?.expanded
})
const isAddingRecipient = computed(() => {
    return addingRecipient.value ? addingRecipient.value.okrx_id === props.okrx.okrx_id : false
})

const isAddingContributor = computed(() => {
    return addingContributor.value ? addingContributor.value.okrx_id === props.okrx.okrx_id : false
})

function addRecipientGoal(){
    contributingScoreboardStore().adding_recipient = props.okrx
    contributingScoreboardStore().adding_contributor = null
    contributingScoreboardStore().selected_scoreboard = props.okrx

    nextTick(() => {
        unickZoom.value.positionNode(`#add-contributor-${props.okrx.okrx_id}`, 20, 200, false, true)
    })
} 

async function addContributingGoal(){
   contributingScoreboardStore().adding_contributor = props.okrx
   contributingScoreboardStore().adding_recipient = null
   contributingScoreboardStore().selected_scoreboard = props.okrx

   nextTick(() => {
    unickZoom.value.toCenter(`#add-contributor-${props.okrx.okrx_id}`, false, 20, 200)
   })
}

function getChildNodeClass(index:any) {
            if(index == 0) {
                if(!isAddingContributor.value) {
                    return 'first-child'
                } else if(contributors.value.length == 1) {
                    return 'last-child'
                }
            } else if(contributors.value.length-1 == index) {
                return 'last-child'
            }
        }


function openOptions(){
    showOptions.value = true
}

function closeOption(){
    if(!isClickOptions.value){
        showOptions.value = false
    }
}

function closeRemoveModal(value:any){
    isClickOptions.value = value  
}

function expandRecipient(){
    contributingScoreboardStore().busy = true

    contributingScoreboardStore().fetchHierarchy({
    eager_load: ['okrxWaypoints', 'okrxEntries'],
    with_counts: ['contributors', 'recipient'],
    okrx_ids:[props.okrx.recipient_id],
    include_parents: true
  }).then(() => { 
    contributingScoreboardStore().canvas_starting_point = recipient.value
    contributingScoreboardStore().canvas_starting_point['expanded'] = true
    contributingScoreboardStore().selected_scoreboard = recipient.value
    nextTick(() => {
        unickZoom.value.positionNode(`#scoreboard-node-${recipient.value!.okrx_id}`, 100, 200, false, true)
    })
    contributingScoreboardStore().busy = false
  })
}

function expandContributors(){
    contributingScoreboardStore().busy = true
    contributingScoreboardStore().fetchHierarchy({
    eager_load: ['okrxWaypoints', 'okrxEntries'],
    with_counts: ['contributors', 'recipient'],
    okrx_ids:[props.okrx.okrx_id],
    include_parents: true
  }).then(() => { 
    contributingScoreboardStore().selected_scoreboard = props.okrx
    contributingScoreboardStore().selected_scoreboard['expanded'] = true
    nextTick(() => {
        unickZoom.value.positionNode(`#scoreboard-node-${props.okrx.okrx_id}`, 100, 200, false, true)
    })
    contributingScoreboardStore().busy = false
  })
}
</script>
<style lang="scss" scoped>
.node {
    width: 300px;
    min-height: 80px;
    background: white;

    .add-reciever {
        position: absolute;
        left: 0px;
        top: 50%;
        transform: translateX(-50%) translateY(-50%);
    }

    .add-contributor {
        position: absolute;
        right: 0px;
        top: 50%;
        transform: translateX(50%) translateY(-50%);
    }

    .add-contributor, .add-reciever {
        z-index: 2;
    }

    .options {
        display: none;
        position: absolute;
        bottom: calc(100% - 2px);
        right: -1px;
        width: calc(100% + 2px);
        z-index: 1;
    }

    &:hover {
        .options {
            display: block;
        }
    }
}

.child-nodes {
    padding-left: 120px;
    .main-line {
        position: relative;
        &::before {
            content: "";
            position: absolute;
            left: -120px;
            height: 2px;
            background: #b7b7b7;
            width: 60px;
            top: 40px;
        }

        .receiver {
            position: absolute;
            height: 25px;
            width: 5px;
            left: -120px;
            top: 40px;
            transform: translateY(-50%);
            background: #b7b7b7;
        }
    }

    .child-item-line {
        position: relative;
        &::after {
            content: "";
            position: absolute;
            left: -60px;
            height: 2px;
            width: 60px;
            background: #b7b7b7;
            top: 40px;
        }
        
        .contributor {
            position: absolute;
            top: 40px;
            width: 0;
            height: 0;
            border-top: 10px solid transparent;
            border-bottom: 10px solid transparent;
            border-right: 10px solid #1560f6;
            right: 0px;
            transform: translateY(-50%);
            z-index: 1;
        }
    }

    &.many-children  > div > {

        .child-item-line {
            position: relative;
            &::before {
                content: "";
                position: absolute;
                left: -60px;
                width: 2px;
                bottom: 0px;
                background: #b7b7b7;
                top: 0px;
            }
            &::after {
                content: "";
                position: absolute;
                left: -60px;
                height: 2px;
                width: 70px;
                background: #b7b7b7;
                top: 40px;
            }
        }
    }

    &.many-children > {
        .first-child > {
            .child-item-line {
                &::before {
                    content: "";
                    position: absolute;
                    left: -60px;
                    width: 2px;
                    bottom: 0px;
                    background: #b7b7b7;
                    top: 40px;
                }
            }
        }
        .last-child > {
            .child-item-line {
                &::before {
                    height: 40px;
                    top: 0px;
                    bottom: initial;
                }
            }
        }
    }
}
.highlight-connection {
            border: 1px solid #1560f6 !important;
            box-shadow: 0 5px 10px rgba(0, 0, 0, 0.15) !important;
        }

.options {

    top: calc(101% - 2px);
        left: -1px;
        width: calc(100% + 2px);
        z-index: 1;
}

</style>
  