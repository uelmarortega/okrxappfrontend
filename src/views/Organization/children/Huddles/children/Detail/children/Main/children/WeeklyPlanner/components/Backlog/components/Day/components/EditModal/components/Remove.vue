<template>
    <button @click="remove" class="btn p-0 px-1">
        <i class="fa-light fa-trash text-danger"></i>
    </button>
</template>
<script>
import { parseISO } from 'date-fns';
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
        remove() {
            if(this.taskPriority?.is_catch_up) {
                swal({
                    title: "Delete this task?",
                    text: "You are removing a catch-up task. This task will still be retained when you originally added it.",
                    icon: "warning",
                    buttons: [
                        "Cancel",
                        {
                            text: 'Delete',
                            closeModal: false,
                        }
                    ],
                    dangerMode: true,
                }).then((willDelete) => {
                    if(willDelete) {
                        toastr.success('Task deleted')
                        swal.close()
                        this.$emit('removed')

                        this.$store.dispatch('task_priorities/destroy', {
                            task_priority_id: this.taskPriority.task_priority_id,
                            immediate: true,
                        })
                        .then(() => {
                            var original_task_priority = this.$store.getters['task_priorities/task_priorities']
                            .sort((a,b) => parseISO(b.priority_date) - parseISO(a.priority_date))
                            .find(i => i.task_id == this.task.task_id)

                            if(original_task_priority) {
                                this.$store.commit('task_priorities/INSERT_ITEM', {
                                    task_priority: {
                                        task_priority_id: original_task_priority.task_priority_id,
                                        has_catch_up: false
                                    }
                                })
                            }
                        })
                    }
                })
            }
            else {
                swal({
                    title: "Delete this task?",
                    text: "This task will not be recovered once deleted.",
                    icon: "warning",
                    buttons: [
                        "Cancel",
                        {
                            text: 'Delete',
                            closeModal: false,
                        }
                    ],
                    dangerMode: true,
                }).then((willDelete) => {
                    if(willDelete) {
                        this.$emit('removed')

                        // remove related task priorities
                        this.$store.getters['task_priorities/task_priorities'].filter(i => i.task_id == this.task.task_id)
                        .map((task_priority) => {
                            this.$store.commit('task_priorities/DELETE_ITEM', {
                                task_priority
                            })
                        })


                        this.$store.dispatch('tasks/destroy', {
                            task_id: this.task.task_id,
                            immediate: true,
                        })
                        .then(() => {
                            swal.close()
                        })
                    }
                })
            }
        },
    }
}
</script>