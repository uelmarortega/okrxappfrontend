<template>
    <div class="mb-2 pb-4 text-sm">
        <p class="text-gray-800" style="font-size: 15px">
            Personality Assessment
        </p>

        <div class="flex items-center mb-4">

        </div>
          <!-- Personal Mission Statement -->
        <PersonalMissionStatement :personal_mission_statement="personalMissionStatement"/>
    </div>
</template>
<script setup lang="ts">
import PersonalMissionStatement from './components/PersonalMissionStatement.vue'

defineProps({
    personalMissionStatement:{
        type:Object,
        required:true
    }
})



</script>
