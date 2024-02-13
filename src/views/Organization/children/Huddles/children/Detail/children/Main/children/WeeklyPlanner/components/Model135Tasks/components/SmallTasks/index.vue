<template>
    <div class="d-flex">
        <TaskLabel/>
        <div class="flex-grow-1">
            <!-- 
                5 small tasks
             -->
             <div class="d-flex">
                <Day @focus-to-another-input="$evt => $emit('focus-to-another-input', $evt)" :ref="`small-${day.getTime()}`" :huddle="huddle" priority="5-small" :date="day" v-for="day in weekDays" :key="day.getTime()"/>
            </div>
        </div>
    </div>
</template>
<script>
// relative components
import Day from './components/Day'
import TaskLabel from './components/TaskLabel'

export default {
    props: {
        huddle: {
            type: Object,
            required: true,
        },
        weekDays: {
            type: Array,
            default: () => ([])
        },
    },
    components: {
        Day,
        TaskLabel,
    },
    methods: {
        focusToInput(date) {
            this.$refs[`small-${date.getTime()}`][0].focusInput()
        }
    },
}
</script>