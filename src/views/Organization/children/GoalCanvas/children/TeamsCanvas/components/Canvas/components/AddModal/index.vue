<template>
    <Modal ref="modal">
        <div class="w-[520px] bg-white rounded">
            <div class="p-4 border-b-2 flex w-full ">
                <div class="w-full text-md font-semibold" v-if="!parentHuddle">Create New Team</div>
                <div class="w-full text-md font-semibold" v-else>Add New Child Team for <b>{{ parentHuddle.team_name }}</b></div>
                <div class="w-[20px] flex justify-end">
                    <Fa :icon="['fal', 'times']" @click="hide"/>
                </div>
            </div>
            <div class="w-full relative" >
                <div>
                    <div class="pt-5 w-full flex justify-center">
                        <button type="button" class="py-1 px-2 bg-blue-600 text-white rounded-full text-sm" @click="create = true">
                            Select from existing Teams
                        </button>
                    </div>
                    <div class="text-gray-500 py-4 flex justify-center">
                        <span>Or</span>
                    </div>
                    <div class="px-5 pt-10" >
                        <CreateTeam :form="form"/>
                    </div>
                </div>
                <div class="absolute top-0 w-full h-full" :class="{'bg-white bg-opacity-75':create}" v-if="create">
                    <div class="mt-5 pb-1 bg-white">
                        <span class="px-5 text-sm font-bold">Select from existing Teams</span>
                    </div>
                    <div class="w-full flex justify-center">
                        <HuddleSearchSelect class="w-full px-5"
                            ref="huddleSelect" id="client" @selectedItem="handleSelectedItem"
                            @clearItem="removeSelectedItem" useSlot>
                            <template v-slot:default="item">
                            <div class="block space-y-1">
                                <p>{{ item.team_name }}</p>
                            </div>
                            </template>
                        </HuddleSearchSelect>
                    </div>
                    <div class="text-gray-500 pt-7 flex justify-center">
                        <span>Or</span>
                    </div>
                    <div class="px-5 pt-[50px] flex justify-center" >
                        <button type="button" class="py-1 px-2 bg-blue-600 text-white rounded-full text-sm" @click="create = false">
                            Create New Team
                        </button>
                    </div>
                </div>           
            </div>
            <div class="flex w-full justify-end p-2" @click="submit">
                <button type="button" class="bg-green-500 py-1 px-5 rounded-full text-white flex" >
                    <CheckMark/>
                    <span class="mt-[3px]">
                        {{form.busy || formExisting.busy ? 'Saving...' : 'Save'}}
                    </span>
                </button>
          </div>
        </div>
    </Modal>
</template>
<script setup lang="ts">
//npm
import { computed, nextTick, ref, type PropType} from 'vue';
import { start_time, end_time } from '@/composables/utils/useDefaultScheduleTime'
import { format } from 'date-fns';
//atomic component
import Modal from '@/components/atomic-design/molecules/Modal.vue'
//related component
import CheckMark from '../EditModal/components/HuddleInfo/components/CheckMark.vue';
import CreateTeam from './components/CreateNewTeam/index.vue'
//common components
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
//store
import { goalCanvasStore } from '@/stores/huddle/goal_canvas';
import { huddleStore } from '@/stores/huddle/huddle';
//type
import type { Huddle } from '@/types/Huddle/Huddle';


const props = defineProps({
    parentHuddle: {
        type: Object as PropType<Huddle>,
        default:null
    },
})


const modal = ref<typeof Modal>()
const create = ref(false)
const huddle = ref<any>(null)

const unickZoom = computed(() => {
    return goalCanvasStore().unickZoom
})

function show(){
 modal.value!.show()
}

function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

const form = ref<Form>(
   new Form({
      name:null,
      team_name: null,
      members: [],
      department: null,
      department_id: null,
    
      task_priority_format: '1-3-5-model',
      default_report_minutes_per_member: 2,
      rotation_enabled: false,
      rotation_type: 'loop',
      rotation_frequency: 'adhoc',
      sort:0,
      is_in_chart:true,
    
      // schedule fields
      start_date: format(new Date(), 'yyyy-MM-dd'),
      start_time: start_time,
      end_time: end_time,
    
      //notifications
      enable_reminder: true,
      reminder_minutes: 15,
      allow_notes: false,
      start_automatically: false,
      notify_users: true,
    
      //frequency
      is_recurring: true,
      frequency: 'week',
      frequency_on:null,
      frequency_number: 1,
      frequency_days: [
        { alias: 'M', name: 'Monday', day_of_week: 'day-2' },
        { alias: 'T', name: 'Tuesday', day_of_week: 'day-3' },
        { alias: 'W', name: 'Wednesday', day_of_week: 'day-4' },
        { alias: 'Th', name: 'Thursday', day_of_week: 'day-5' },
        { alias: 'F', name: 'Friday', day_of_week: 'day-6' }
      ],

      eager_loads: ['childTeams.huddleUsers.user.profile', 'childTeams.huddleUsers.user.positions', 'childTeams.department','childTeams.schedule','huddleUsers.user.positions','huddleUsers.user.profile']
    })
  )

const formExisting = ref<Form>(
   new Form({
      parent_id:null,
      is_in_chart: true,
      sort:0,
      eager_loads: ['childTeams.huddleUsers.user.profile', 'childTeams.huddleUsers.user.positions', 'childTeams.department','childTeams.schedule','huddleUsers.user.positions','huddleUsers.user.profile']
    })
)

async function submit(){
  
    if(!create.value){
        if(props.parentHuddle){
            props.parentHuddle.expand = true
            form.value.parent_id = props.parentHuddle.huddle_id
            form.value.sort = props.parentHuddle.child_teams.length > 0 ? props.parentHuddle.child_teams[props.parentHuddle.child_teams.length-1].sort+1: 0
        }else{
            form.value.sort =  goalCanvasStore().topLevelTeams.length > 0 ? goalCanvasStore().topLevelTeams[goalCanvasStore().topLevelTeams.length-1].sort+1: 0
        }
        form.value.name = form.value.team_name + 'Huddle'
        await huddleStore().post(form.value).then((data:any) => {
            goalCanvasStore().currentItem = data
            if(!data.parent_id){
                goalCanvasStore().topLevelTeams.push(data)
                goalCanvasStore().topLevelTeams.sort((a:any,b:any) => a.sort - b.sort)
            }else{
                props.parentHuddle.child_teams.push(data)
                props.parentHuddle.child_teams.sort((a:any,b:any) => a.sort - b.sort)
            }
            hide()
            zoomTeam(data)
        })
    }else{
        if(props.parentHuddle){
            props.parentHuddle.expand = true
            formExisting.value.parent_id = props.parentHuddle.huddle_id
            formExisting.value.sort = props.parentHuddle.child_teams.length > 0 ? props.parentHuddle.child_teams[props.parentHuddle.child_teams.length-1].sort+1: 0
        }else{
            formExisting.value.sort =  goalCanvasStore().topLevelTeams.length > 0 ? goalCanvasStore().topLevelTeams[goalCanvasStore().topLevelTeams.length-1].sort+1: 0
        }
        await huddleStore().patch(huddle.value?.huddle_id,formExisting.value).then((data:any) => {
            goalCanvasStore().fetchHierarchy({})
            goalCanvasStore().currentItem = data
            if(!data.parent_id){
                goalCanvasStore().topLevelTeams.push(data)
                goalCanvasStore().topLevelTeams.sort((a:any,b:any) => a.sort - b.sort)
            }else{
                props.parentHuddle.child_teams.push(data)
                props.parentHuddle.child_teams.sort((a:any,b:any) => a.sort - b.sort)
            }
            hide()
            zoomTeam(data)
        })
    }
    formExisting.value.reset()
    form.value.reset() 
}

function zoomTeam(data:any) {
    if(unickZoom.value) {
        nextTick(() => {
            setTimeout(() => {
                unickZoom.value.toCenter(`#node-${data.huddle_id}`, false, 200)
            }, 500)
        })
    }
}

function handleSelectedItem(value:any){
    huddle.value = value
}

function removeSelectedItem(){
    huddle.value = null
}

defineExpose({
    show
})

</script>