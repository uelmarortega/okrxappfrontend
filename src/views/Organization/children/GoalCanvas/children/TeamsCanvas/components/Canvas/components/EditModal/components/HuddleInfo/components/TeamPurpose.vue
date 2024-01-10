<template>
<div>
    <label for="team_purpose" class="text-sm leading-normal text-gray-700 font-bold">
        <Fa :icon="['fal', 'book']" class="mr-1" />
        Team Purpose
        <Fa :icon="['fal', 'info-circle']" class="text-primary mr-2" /> 
    </label>
    <div class="mt-4">
        <TipTapEditor
            v-model="form.team_purpose"
            placeholder="Description..."
            height="h-48"
            class="mb-5"
            hideFooter
          />
    </div>
</div>
</template>
<script setup lang="ts">
//related components 
import TipTapEditor from '@/components/TipTap/index.vue'


defineProps({
    form:{
        type: Object,
        required: true
    }
})

</script>

