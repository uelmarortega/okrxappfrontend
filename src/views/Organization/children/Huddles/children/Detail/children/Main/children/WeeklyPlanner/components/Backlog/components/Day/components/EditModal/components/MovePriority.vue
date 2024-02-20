<template>
    <b-dropdown variant="link" menu-class="border-0 shadow-sm py-0" toggle-class="btn text-decoration-none text-dark p-0 px-1" no-caret dropright>
        <template v-slot:button-content>
            <i class="fa-regular fa-arrow-turn-down-right"></i>
        </template>
        <b-dropdown-item class="py-1 relative" @click="movePriority('1-big')">
            <img class="d-inline-block mr-2" :src="asset('/images/huddleboard/tasks/1-big.png')"> 1 big thing

            <i v-if="task.priority == '1-big'" class="fa-solid fa-check text-primary"></i>
        </b-dropdown-item>
        <b-dropdown-item class="py-1 relative" @click="movePriority('3-medium')">
            <img class="d-inline-block mr-2" :src="asset('/images/huddleboard/tasks/3-medium.png')"> 3 medium things

            <i v-if="task.priority == '3-medium'" class="fa-solid fa-check text-primary"></i>
        </b-dropdown-item>
        <b-dropdown-item class="py-1 relative" @click="movePriority('5-small')">
            <img class="d-inline-block mr-2" :src="asset('/images/huddleboard/tasks/5-small.png')"> 5 small things

            <i v-if="task.priority == '5-small'" class="fa-solid fa-check text-primary"></i>
        </b-dropdown-item>
        <b-dropdown-divider class="py-0"></b-dropdown-divider>
        <b-dropdown-item class="py-1 relative" @click="movePriority('backlog')">
            <i class="fa-regular fa-list mr-2"></i> Backlog

            <i v-if="task.priority == null" class="fa-solid fa-check text-primary"></i>
        </b-dropdown-item>
    </b-dropdown>
</template>
<script>
// npm dependencies
import { mapGetters } from 'vuex';

export default {
    props: {
        task: {
            type: Object,
            required: true,
        },
        taskPriority: {
            type: Object,
        },
    },
    computed: {
        ...mapGetters({
            huddle: 'huddles/current_huddle'
        }),
    },
    methods: {
        movePriority(data) {
            if(data != this.task.priority) {
                switch(data) {
                    case 'backlog':
                        var task_priority = this.$store.getters['task_priorities/task_priorities'].find(i => i.task_id == this.task.task_id && !i.has_catch_up)

                        this.$store.dispatch('task_priorities/destroy', {
                            task_priority_id: task_priority.task_priority_id,
                            immediate: true,
                        })

                        // change start_date of the task
                        var form = new Form({
                            start_date: task_priority.priority_date,
                            priority: null
                        })

                        this.$store.dispatch('tasks/update', {
                            task_id: this.task.task_id,
                            form,
                            immediate: true
                        })

                        toastr.success('Task Priority moved to backlog')
                        break
                    default: 
                        var form = new Form({
                            task_id: this.task.task_id,
                            huddle_id: this.huddle.huddle_id,
                            user_id: this.task.assigned_user_id,
                            priority: data,
                            priority_date: this.taskPriority?.priority_date || this.task.start_date,
                            sort: 0,
                            placeholder: 'todo',
                            eager_loads: ['taskPriorityHistory']
                        })

                        this.$store.commit('tasks/INSERT_ITEM', {
                            task: {
                                task_id: this.task.task_id,
                                priority: data
                            },
                        })

                        this.$store.dispatch('task_priorities/store', {
                            form,
                        })
                        toastr.success(`Task Priority moved to ${data} task`)
                        break
                }
            }
        },
    }
}
</script>
<style lang="scss" scoped>
.fa-check {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translate(0, -50%);
}
</style>