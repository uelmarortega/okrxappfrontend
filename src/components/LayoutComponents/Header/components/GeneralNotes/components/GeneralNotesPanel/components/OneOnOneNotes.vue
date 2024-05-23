<template>
  <div class="text-sm flex border-0 text-left px-3 py-1">
    <div class="border note-one-on-one">
      <div class="flex justify-between">
        <div class="flex items-center">
          <span class="muted mr-1">1:1</span>
          <span class="text-xs muted mr-2 capitalize px-1 rounded bg-[#d276fd42]" >{{ note.privacy }}</span>
        </div>
        <div class="flex">
          <div class="flex items-center">
          
            <span class="text-sm muted mr-2">{{ dateNote }}</span>
          </div>
          <div>
            <dropdown text="Bottom" placement="left">
              <template #trigger>
                <span class="cursor-pointer px-1">
                  <Fa :icon="['fas', 'ellipsis-h']"></Fa>
                </span>
              </template>
              <list-group>
                <list-group-item @click="goToOneOnOne">
                  <template #prefix>
                    <Fa :icon="['fal', 'arrow-up-right-from-square']" ></Fa>
                  </template>
                  Go to Session
                </list-group-item>
              </list-group>
            </dropdown>
          </div>
          
        </div>
      </div>
       <div class="text-sm font-semibold py-1 h-[25px] w-full text-ellipsis whitespace-nowrap overflow-hidden" v-html="note.text">
       </div>
    </div>
   
  </div>
</template>

<script setup lang="ts">
//npm
import { type PropType, computed } from 'vue';
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import { useRouter } from 'vue-router'
//type
import type { Note } from '@/types/Note/Note';
import { organizationStore } from '@/stores/organization/organization';


const props = defineProps({
  note:{ 
    type:Object as PropType<Note>,
    required: true
  }
})

const router = useRouter()
const emit = defineEmits(['generalNotesClose'])

const dateNote = computed(() => {
  var currentDate = new Date();
  var noteDate = new Date(props.note.created_at)
  if(currentDate.getDate() === noteDate.getDate()){
    return 'Today'
  }else if(currentDate.getDate() - 1 === noteDate.getDate()){
    return 'Yesterday'
  }else{
    return noteDate.toLocaleDateString()
  }
})

const getSaveOrganization = computed(() => {
  return organizationStore().entries.find(i => i.organization_id == props.note.organization_id);
})

function goToOneOnOne(){
  emit('generalNotesClose')
  router.push({ name: 'one_on_one.main', params: { one_on_one_id: props.note.session?.sessionable_id, uuid: getSaveOrganization.value?.uuid}, query: { session_date: props.note.session?.session_date}})
}

</script>
<style lang="scss" scoped>
.note-huddle {
    width: 100%;
    height: 60px;
    border-radius: 5px;
    padding: 10px;
    border: 1px solid var(--primary);
    background: #2d8fff42;

    &:hover {
        box-shadow: -2px 0.125rem 0.25rem 0 rgba(58, 59, 69, 0.2) !important;
    }
}
.note-one-on-one {
    width: 100%;
    height: 60px;
    border-radius: 5px;
    padding: 10px;
    border: 1px solid #C252F6;
    background: #c252f642;

    &:hover {
        box-shadow: -2px 0.125rem 0.25rem 0 rgba(58, 59, 69, 0.2) !important;
    }
}
.note-win-win {
    width: 100%;
    height: 60px;
    border-radius: 5px;
    padding: 10px;
    border: 1px solid #34D188; 
    background: #34D18842;

    &:hover {
        box-shadow: -2px 0.125rem 0.25rem 0 rgba(58, 59, 69, 0.2) !important;
    }
}
</style>