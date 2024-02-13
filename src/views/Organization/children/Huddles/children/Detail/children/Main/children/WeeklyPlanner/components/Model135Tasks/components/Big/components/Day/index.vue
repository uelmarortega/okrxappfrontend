<template>
    <div class="day">
        <div class="position-relative">
            <Create @created="handleCreated" class="create-task-priority p-3" v-show="taskPriorities.length == 0"
                :isReadonly="isReadonly"
                :date="date" :huddle="huddle" priority="1-big"
                :order="(taskPriorities[0]?.order || 0) + 1" />
        </div>
        <TaskPriorities :huddle="huddle" :date="date" :priority="priority" :taskPriorities="taskPriorities" :isFinalized="isReadonly" />
    </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, nextTick, type PropType } from 'vue';
import { isPast, isSameDay, parseISO, startOfDay } from 'date-fns';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

// stores
import { taskPriorityStore } from '@/stores/task/task_priority';
import { sessionStore } from '@/stores/session/session';

// relative components
import Create from './components/Create.vue';
import TaskPriorities from './components/TaskPriorities/index.vue';

const props = defineProps({
    huddle: {
        type: Object as PropType<Huddle>,
        required: true,
    },
    date: {
        type: Date,
        required: true
    },
    priority: {
        type: String,
    },

})

const emits = defineEmits(['focus-to-another-input'])

// computed
const taskPriorities = computed(() => taskPriorityStore().entries.filter(i => i.huddle_id == props.huddle.huddle_id
    && i.user_id === sessionStore().meta?.current_user_id
    && i.priority === props.priority
    && isSameDay(parseISO(i.priority_date), props.date))
    .sort((a, b) => a.order - b.order))
const isReadonly = computed(() => startOfDay(props.date) < startOfDay(new Date()))

// functions 
function handleCreated() {
    nextTick(() => {
        emits('focus-to-another-input', props.date)
    })
}
</script>
<style lang="scss" scoped>
.create-task-priority {
    position: absolute;
    width: 100%;
    z-index: 1;
}

.day {
    flex: 1;
}
</style>