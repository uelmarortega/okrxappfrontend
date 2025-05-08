<template>
  <div class="mb-2 pb-4 text-sm">
    <p class="text-gray-800 dark:text-white" style="font-size: 15px">Personality Assessment</p>

    <div class="flex items-center mt-4 mb-4">
      <div class="pb-4 text-sm w-full flex flex-row h-[75px]">
        <BirdProfiles
          :birdProfile="current_member?.bird_profile"
          :userId="current_member?.user_id"
        />
        <LoveLanguage
          :loveLanguage="current_member?.love_language"
          :userId="current_member?.user_id"
        />
      </div>
    </div>
    <!-- Personal Mission Statement -->
    <PersonalMissionStatement 
      :personalMissionStatement="personal_mission_statement"   
      :userId="current_member?.user_id"
    />
  </div>
</template>
<script setup lang="ts">
//npm
import { computed } from 'vue'
//related component
import PersonalMissionStatement from './components/PersonalMissionStatement/index.vue'
import LoveLanguage from './components/LoveLanguage/index.vue'
import BirdProfiles from './components/BirdProfile/index.vue'
//store
import { missionStatementStore } from '@/stores/mission_statement'

const props = defineProps({
  personalMissionStatement: {
    required: true
  },
  current_member: {
    type: Object,
    default: null
  }
})

const personal_mission_statement = computed(() => 
  missionStatementStore().entries.find((i) => i.user_id == props.current_member.user_id)
)

</script>
