<template>
    <div>
        {{ usage }}
    </div>
</template>
<script setup lang="ts">
import type { AiUsage } from '@/types/AI/AiUsage';
import { computed, type PropType } from 'vue';

const props = defineProps({
    aiUsage: {
        type: Object as PropType<AiUsage>,
        required: true
    }
})

// computed
const usage = computed(() => {
    if (props.aiUsage.duration_in_seconds) {
        // return seconds if less than 60 and minutes if greater than 60
        return props.aiUsage.duration_in_seconds < 60 ? `${Math.floor(props.aiUsage.duration_in_seconds)} seconds` : `${Math.floor(props.aiUsage.duration_in_seconds / 60)} minute(s)`
    } else {
        return (props.aiUsage.prompt_tokens + props.aiUsage.completion_tokens) + ' tokens'
    }
})
</script>