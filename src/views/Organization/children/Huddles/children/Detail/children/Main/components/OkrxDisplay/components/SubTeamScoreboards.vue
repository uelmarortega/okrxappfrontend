<template>
  <div v-for="huddle in leadingHuddles" :key="huddle.huddle_id">
    <div class="border-t p-4">
      <div>
          <span class="text-sm dark:text-black-400">Child Team OKRx Scoreboards - <b>{{huddle.name}}</b></span>
      </div>
      <OkrxDisplays
          class="mt-3"
          :okrxDisplayableId="huddle.huddle_id"
          okrxDisplayableType="huddle"
          :okrxDisplayType="OkrxDisplayType.Team"
        />
    </div>
  </div>

    
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, onMounted } from 'vue'
//types
import type { Huddle } from '@/types/Huddle/Huddle'
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
//related components
import OkrxDisplays from '@/components/atomic-design/molecules/Okrx/OkrxDisplays/index.vue'
//store
import { huddleStore } from '@/stores/huddle/huddle';
import { huddleUserStore } from '@/stores/huddle/huddle_user';
// enum
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType'

const props = defineProps({
  ownerId: {
    type: Number as PropType<number | null>,
    required: false
  },
  huddleId: {
    type: Number as PropType<number | null>,
    required: false
  },
})

const currentHuddleUser = computed(() => {
  return huddleUserStore().entries.find((huddleUser: HuddleUser) => {
    return huddleUser.huddle_id === props.huddleId && huddleUser.user_id === props.ownerId
  })
})

const leadingHuddles = computed(() => {
  return huddleStore().entries.filter((huddle: Huddle) => {
    if(huddle.parent_id === props.huddleId){
      var leader = huddleUserStore().entries.find((huddleUser: HuddleUser) => {
        return huddleUser.huddle_id === huddle.huddle_id && huddleUser.user_id === currentHuddleUser.value?.user_id && huddleUser.role === 'leader'
      })
      return leader !== undefined
    }
  }).sort((a:any, b:any) => a.sort - b.sort)
})

onMounted(() => {
  huddleStore().get({
    params: { parent_id: props.huddleId,
      eager_loads:['huddleUsers'],
      not_paginated: true,
     }})
})
</script>