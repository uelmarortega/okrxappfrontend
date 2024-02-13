<template>
    <div class="d-flex">
        <TaskLabel/>
        <div class="flex-grow-1 d-flex">
            <Day @focus-to-another-input="($evt: any) => $emit('focus-to-another-input', $evt)" :date="day" priority="1-big" :huddle="huddle" v-for="day in weekDays" :key="day.getTime()"/>
        </div>
    </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

// relative components
import TaskLabel from './components/TaskLabel.vue';
import Day from './components/Day/index.vue';

const props = defineProps({
    huddle: {
        type: Object as PropType<Huddle>,
        required: true
    },
    weekDays: {
        type: Array as PropType<Date[]>,
        required: true
    },
})
</script>