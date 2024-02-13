<template>
    <div class="day position-relative">
        <TaskPriorities minHeight="159" :huddle="huddle" :date="date" :priority="priority" :taskPriorities="taskPriorities" :taskPriorityHistoryId="taskPriorityHistoryId" :isFinalized="isFinalized" :sort="sort"/>

        <div class="create-task-priority  px-3">
            <Create @created="handleCreated(index + 1)" v-show="index > taskPriorities.length - 1" ref="create-input" class="mb-3" v-for="(input, index) in missingEntries" :key="index" :date="date" :huddle="huddle" :priority="priority" :taskPriorityHistoryId="taskPriorityHistoryId" :sort="sort"/>
        </div>
    </div>
</template>
<script>
// npm dependencies
import { format } from 'date-fns';
import { mapGetters } from 'vuex';

// relative components
import Create from '../../../big/components/Day/components/Create'
import TaskPriorities from '../../../big/components/Day/components/TaskPriorities'

export default {
    props: {
        huddle: {
            type: Object,
            required: true,
        },
        date: {
            type: Date,
            required: true
        },
        priority: {
            type: String,
        },
    },
    computed: {
        ...mapGetters({
            currentHuddleUser: 'huddle_users/current_huddle_user',
            isDragging: 'task_priorities/dragging_priority'
        }),
        taskPriorityHistories() {
            return this.$store.getters['task_priority_histories/task_priority_histories'].filter(i => i.huddle_id == this.huddle.huddle_id && i.priority_date == format(this.date, 'yyyy-MM-dd'))
        },
        taskPriorityHistoryId() {
            return this.taskPriorityHistories[0]?.task_priority_history_id
        },
        taskPriorities() {
            return this.$store.getters['task_priorities/task_priorities']
            .filter(i => i.user_id == this.currentHuddleUser.user_id 
            && this.taskPriorityHistories.find(x => x.task_priority_history_id == i.task_priority_history_id)
            && i.priority == this.priority
            )
            .sort((a,b) => a.sort - b.sort)
        },
        sort() {
            return this.taskPriorities[this.taskPriorities.length - 1]?.sort + 1 || 1
        },
        isFinalized() {
            return this.taskPriorityHistories[0]?.finalized == 1
        },
        missingEntries() {
            var input = []

            for(var i = 0; i < 3; i++) {
                input.push(i)
            }

            return input
        },
    },
    components: {
        Create,
        TaskPriorities,
    },
    methods: {
        focusInput(index) {
            if((index || this.taskPriorities.length) < 3) {
                this.$refs[`create-input`][index || this.taskPriorities.length].focus()
            } else {
                this.$emit('focus-to-another-input', this.date)
            }
        },
        handleCreated(index) {
            this.$nextTick(() => {
                this.focusInput(index)
            })
        },
    },
}
</script>
<style lang="scss" scoped>
.create-task-priority {
    position: absolute;
    width: 100%;
    z-index: 1;
    bottom: 0;
}

.draggable-list {
    position: relative;
    min-height: 159px;

    &.is-dragging {
        z-index: 2;
    }
}

.day {
    flex: 1;
}
</style>