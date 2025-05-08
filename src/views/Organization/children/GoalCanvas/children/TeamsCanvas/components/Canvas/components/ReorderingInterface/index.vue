<template>
    <div ref="el1" v-if="clipForReordering"  :id="'reorder-interface'">
        <OptionPanel :form="form" @handle-sorted="emits('performSort')"/>
        <div v-if="clipForReordering" class="reorder-interface dark:bg-black-600">
            <div class="node-container draggable zoomable">
                <div class="flex">
                    <div>
                        <Node v-if="parentNode" :huddle="parentNode"/>
                    </div>
                    <div :class="parentNode ? 'display-line' : ''">
                        <Draggable class="child-nodes pl-5"  
                            handle=".grab-this" :list="nodesToReorder"
                            @choose="handleSort"
                            @end="dragging=false" 
                            @sorted="handleSorted" 
                            v-if="nodesToReorder.length > 0"
                            :class="(nodesToReorder.length > 1 ? 'many-children' : '')+' '+(dragging ? 'dragging' : '')" 
                            :sort="true"
                            noPleaseHolder 
                            group="huddle-reorder" identifier-field="huddle_id">
                            <template v-slot:body="{ item,index }">
                                <div :class="getChildItemClass(index)" class="child-item grab-this" :id="'node-reorder-interface-'+item.huddle_id">
                                    <Node class="dont-drag" :huddle="item!"/>
                                </div>
                            </template>
                        </Draggable>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
//npm
import { computed, nextTick, ref, watch, onMounted} from 'vue';
import jQuery from 'jquery';
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';
import { huddleStore } from '@/stores/huddle/huddle';
//related components
import OptionPanel from './components/OptionPanel.vue'
import Node from './components/Node.vue'
// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
//lib
import UnickZoom from '@/lib/UnickZoom.js' 

const unickZoom = ref<any>(null)
const el1 = ref<any>()
const dragging=ref(false)
const sorting = ref(false)

const form = ref<Form>(
  new Form({
    sort_data: []
  })
)
const emits = defineEmits(['performSort'])
const clipForReordering = computed(() => {
    return goalCanvasStore().clipForReordering
})

const parentNode  = computed(() => {
    if(clipForReordering.value){
        return huddleStore().entries.find((huddle:any) => {
            return huddle.huddle_id === clipForReordering.value.parent_id
        })
    }
    return null
})

const nodesToReorder = computed(() =>{
    if(clipForReordering.value){
        return huddleStore().entries.filter((huddle:any) => {
            return huddle.parent_id === clipForReordering.value.parent_id && huddle.is_in_chart
        }).sort((a:any,b:any) => a.sort - b.sort)
    }
    return []
})

function handleSorted(data: Array<any>) {
    form.value.sort_data = data.map((i: any, index: number) => ({
        huddle_id: i.huddle_id,
        sort: index + 1,
    }))
    
  }

function getChildItemClass(index:number){
    if(nodesToReorder.value.length > 1){
        if(index == 0) {
            return 'first-child'
        } else if(index == nodesToReorder.value.length - 1) {
            return 'last-child'
        }
    }
}

function initializeUnickZoom(){
    sorting.value = false
         // @ts-ignore
        unickZoom.value = new UnickZoom(jQuery('#reorder-interface'))
        unickZoom.value.disableDragoverlay = true
        unickZoom.value.highlightClass = ''  
        unickZoom.value.initialize()  
}

function handleSort(){
    dragging.value = true
    sorting.value = true
}




onMounted(() => {
    initializeUnickZoom()
   
})

watch(() => clipForReordering.value, () => {
   
    if(clipForReordering.value){
        nextTick(() => {
            
            unickZoom.value.toCenterForReorder(`#node-reorder-interface-${clipForReordering.value.huddle_id}`, false, 400)
        })
            
      }


}, { immediate: true })

</script>
<style lang="scss">
#reorder-interface {
    position: absolute!important;
    width: 100%;
    height: 100%;
    left: 0px;
    top: 0px;
}
.reorder-interface {
    position: absolute;
    background: #ededed;
    height: 100%;
    width: 100%;
    left: 2px;
    top: 0px;
    z-index: 2;
    white-space: nowrap;
    display: flex;
    overflow: hidden;
    user-select: none;

    .node-container {
        position: absolute;
        padding: 30px;
    }

    .display-line {
        .child-nodes {
            &::before {
                content: "";
                position: absolute;
                left: 330px;
                height: 2px;
                background: #b7b7b7;
                width: 30px;
                top: 75px;
            }

            .child-item {
                position: relative;
                &::after {
                    content: "";
                    position: absolute;
                    left: -20px;
                    height: 2px;
                    width: 20px;
                    background: #b7b7b7;
                    top: 45px;
                }
            }

            &.many-children {

                .child-item {
                    position: relative;
                    &::before {
                        content: "";
                        position: absolute;
                        left: -20px;
                        width: 2px;
                        bottom: -26px;
                        background: #b7b7b7;
                        top: 0px;
                    }
                    &::after {
                        content: "";
                        position: absolute;
                        left: -20px;
                        height: 2px;
                        width: 20px;
                        background: #b7b7b7;
                        top: 45px;
                    }
                }

                .first-child {
                    position: relative;
                    &::before {
                        content: "";
                        position: absolute;
                        left: -20px;
                        width: 2px;
                        bottom: -26px;
                        background: #b7b7b7;
                        top: 45px;
                    }
                }
                .last-child {
                    position: relative;
                    &::before {
                        height: 45px;
                        top: 0px;
                        bottom: initial;
                    }
                }
            }

            &.dragging {
                .child-item {
                    &::after {
                        display: none;
                    }
                    &::before {
                        display: none;
                    }
                }
            }
        }
    }
}
</style>