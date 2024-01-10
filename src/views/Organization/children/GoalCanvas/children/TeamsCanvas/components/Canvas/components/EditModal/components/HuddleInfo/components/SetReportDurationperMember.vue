<template>
   <div>
    <h6 class="text-sm leading-normal text-gray-700 font-normal mb-2">Report duration per member</h6>
      <div class="space-y-1">    
        <div>              
            <InputMinute id="default_duration_per_member" v-model="form.default_report_minutes_per_member"
                text="minute(s)" :icon="{ type: 'fal', name: 'hourglass-half' }" :input-width="'w-[550px]'"/>
             <HasError :form="form" field="default_duration_per_member" />
        </div>
        <label for="default_duration_per_member" class="text-base text-gray-500 font-normal">Time allocated for each
              member to report</label>
      </div>
    </div>
</template>
<script setup lang="ts">
//components
import InputMinute from '@/components/atomic-design/molecules/InputMinute.vue'


defineProps({
    form:{
        type: Object,
        required: true
    }
})

</script>
