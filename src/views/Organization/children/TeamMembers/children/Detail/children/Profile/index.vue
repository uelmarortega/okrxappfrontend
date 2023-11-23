<template>
  <div class="mx-auto w-full px-[150px]" id="profile">
    <div class="w-full flex justify-center p-10 mt-5">
      <!-- personal information-->
      <UserAvatarEditor :user="current_member" v-if="current_member" />
    </div>
    <!-- personal information-->
    <PersonalInformation :profile="profile" />
    <!-- contact information -->
    <ContactInformation :current_member="current_member" />
    <!-- address information -->
    <AddressInformation :profile="profile" />

    <!-- personality assessment -->
    <PersonalityAssessment
      :personalMissionStatement="current_member?.personal_mission_statement"
      :current_member="current_member"
    />

    <!-- Personal Goals -->
    <PersonalGoalsList :current_member="current_member" />
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, computed, onMounted } from 'vue'

// relative components
import PersonalInformation from './components/PersonalInformation/index.vue'
import ContactInformation from './components/ContactInformation/index.vue'
import AddressInformation from './components/AddressInformation/index.vue'
import PersonalityAssessment from './components/PersonalityAssessment/index.vue'
import PersonalGoalsList from './components/PersonalGoals/index.vue'

import UserAvatarEditor from './../../components/AvatarEditor.vue'
import type { User } from '@/types/User/User'

//store
import { profileStore } from '@/stores/profile'
import { missionStatementStore } from '@/stores/mission_statement'


const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

// computed
const profile = computed(() =>
  profileStore().entries.find((i) => i.user_id == props.current_member.user_id)
)

onMounted(() => {
  if(props.current_member?.personal_mission_statement){
    missionStatementStore().insert(props.current_member?.personal_mission_statement)
  }
})
</script>
