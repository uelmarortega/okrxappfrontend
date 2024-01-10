<template>
    <Modal ref="modal">
        <div class="w-[1140px] modal-content  bg-white rounded">
            <div class="p-4 border-b-2 flex w-full h-[55px]">
                <FormInput :form="form" field="team_name" :noPadding="true" :hideHover="true" :noBorder="true" class="w-full" v-if="editingTeamName" ref="target" :addClass="'text-md'"/>
                <span class="text-md font-semibold w-1/2 h-full mt-1 flex items-center" v-else >
                   {{  huddle.team_name || huddle.name }}  <Fa :icon="['fal', 'pen']"  class="ml-1" @click="editingTeamName = true"/>
                </span>
                <div class="flex items-center justify-end" :class="[{'w-1/2': !editingTeamName},{'w-[20px]':editingTeamName}]">
                    <RouterLink target="_blank" class="text-blue-500 mr-4 cursor-pointer text-sm" :to="{   name: 'huddle.main', params: {huddle_id: props.huddle.huddle_id}}">
                        <Fa :icon="['fal', 'arrow-up-right-from-square']" />
                        Open Huddle
                    </RouterLink>
                    <Fa :icon="['fal', 'times']" @click="hide"/>
                </div>   
            </div>
            <div>
                <EditModalTabs @setTabPage="setTabView" :huddle="huddle"/>
            </div>
            <div>
                <TeamMembers v-if="view==='Team Members'" :huddle="huddle" class="h-full" />
                <HuddleInfo v-if="view==='Huddle Info'" class="h-full" :huddle="huddle"/>
            </div>
        </div>

    </Modal>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted} from 'vue';
import { onClickOutside } from '@vueuse/core'


// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

//atomic component
import Modal from '@/components/atomic-design/molecules/Modal.vue'


//related component
import EditModalTabs from './components/EditModalTabs.vue'
import FormInput from '../FormInput.vue';
import HuddleInfo from './components/HuddleInfo/index.vue'
import TeamMembers from './components/TeamMembers/index.vue'


const props = defineProps({
    huddle: {
    type: Object as PropType<Huddle>,
    required: true
    },
})

const modal = ref<typeof Modal>()

const form = ref<Form>(
  new Form({
    team_name: ''
  })
)

const editingTeamName = ref(false)
const target = ref(null)
const view = ref('Team Members')


onClickOutside(target, event => {
    editingTeamName.value = false
    console.log(event)
})

function show(){
 modal.value!.show()
}


function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}

function setTabView(value:any){
    view.value = value
}

defineExpose({
    show
})

onMounted(() => {
    form.value.team_name = props.huddle.team_name    
})

</script>
<style scoped>
.modal-content{
    height: calc(100vh - 40px);
}
.modal-sub-content{
    height: calc(99vh - 5px);
}

</style>