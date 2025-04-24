<template> 
    <div class="flex w-full items-center">
        <div class="space-y-2 w-full">
            <h6 class="text-sm leading-normal text-gray-700 font-bold dark:text-black-400">Send Reminder</h6>
        </div>
        <div class="space-y-2 w-full flex justify-end mr-3">
            <YesNoToggle v-model="form.enable_reminder" />
        </div>
    </div> 
    <div class="w-full">
        <InputMinute id="remind_minutes" v-model="form.reminder_minutes" :input-width="'w-[520px]'" />
        <HasError :form="form" field="remind_minutes" />
        <label for="remind_minutes" class="text-base text-gray-500 font-normal">Members will be notified before the huddle
            starts.</label>
    </div>
</template>
<script setup lang="ts">
  // common components
  import YesNoToggle from '@/components/atomic-design/atoms/YesNoToggle.vue'
  import InputMinute from '@/components/atomic-design/molecules/InputMinute.vue'

    // @ts-ignore
    import { HasError } from 'vform/src/components/tailwind'

defineProps({
    form:{
        type: Object,
        required: true
    }
})

</script>
