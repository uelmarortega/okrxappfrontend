<template>
   <div class="space-y-2 w-1/2">
       <label for="huddle_format" class="text-sm leading-normal text-gray-700 font-bold">
        Huddle Format
       </label>
       <div id="huddle_format" class="flex gap-x-4">
       <Radio name="huddle_format" value="top-3" v-model="form.task_priority_format">
        <span class="flex items-center gap-x-2">
            <Top3Icon class="muted" />
              Top 3 Daily
        </span>
       </Radio>
       <Radio name="huddle_format" value="1-3-5-model" v-model="form.task_priority_format" checked>
        <span class="flex items-center gap-x-2">
            <Task135Icon class="muted" />
             1-3-5 Model
        </span>
       </Radio>
       </div>
    </div>
</template>
<script setup lang="ts">
    //components
    import Radio from '@/components/atomic-design/atoms/Radio.vue'
    import Top3Icon from '@/components/atomic-design/atoms/icons/huddle/Top3.vue'
    import Task135Icon from '@/components/atomic-design/atoms/icons/huddle/1-3-5.vue'

defineProps({
    form:{
        type: Object,
        required: true
    }
})
</script>