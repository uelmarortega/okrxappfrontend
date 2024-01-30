<template>
  <div>
    <Draggable v-show="expanded" class="relative min-h-[50px] w-full" :list="memberHuddleUsers" @sorted="handleSorted"
            :sort="!readonly"
            group="huddle_users" identifier-field="huddle_user_id">
            <template v-slot:body="{ item }">
                <ParticipantItem :participant="item" @remove-participant="huddleRemoveParticipant"/>
            </template>
        </Draggable>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed,  ref, type PropType } from 'vue'
  
// types
import type { Huddle } from '@/types/Huddle/Huddle'
  
// store
import { huddleUserStore } from '@/stores/huddle/huddle_user'
  
// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
  
// relative components
import ParticipantItem from './ParticipantItem.vue'

  
  const props = defineProps({
    huddleUsers: {
      type: Array<any>,
      required: true
    },
    huddle: {
      type: Object as PropType<Huddle>,
      required: true
    },
    readonly: {
      type: Boolean
    }
  })
  
  // state
  const expanded = ref(true)
  
  // computed
  const memberHuddleUsers: any = computed(() =>
    props.huddleUsers
      .filter((i: any) => i.role != 'observer').sort((a:any,b:any) => a.order - b.order)
  )

  // methods
  function handleSorted(data: Array<any>) {
    huddleUserStore().sort({
      sort_data: data.map((i: any, index: number) => ({
        huddle_user_id: i.huddle_user_id,
        order: index + 1,
        role: i.role == 'observer' ? 'member' : i.role
      }))
    })
  }

  function huddleRemoveParticipant(data:Number){
    let index = props.huddle.huddle_users.findIndex((i:any) => i.huddle_user_id === data)
    props.huddle.huddle_users.splice(index, 1)
  }
  
  </script>
  