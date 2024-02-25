<template>
    <button :disabled="form.busy" @click="submit" class="btn p-0 px-1">
        <b-spinner v-if="form.busy" small />
        <i v-else class="fa-light fa-clone"></i>
    </button>
</template>
<script>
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
    data: () => ({
        form: new Form({
            title: null,
            assigned_user_id: null,
            priority: null,
            start_date: null,
            sort: null,
            placeholder: 'todo',
            color: null,
        })
    }),
    methods: {
        async submit() {
            if(this.taskPriority) {
                this.form.title = this.task.title
                this.form.user_id = this.taskPriority.user_id
                this.form.huddle_id = this.huddle.huddle_id
                this.form.priority = this.taskPriority.priority
                this.form.priority_date = this.taskPriority.priority_date
                this.form.color = this.task.color
                this.form.sort = parseFloat(this.taskPriority.sort) + 0.0001

                this.$emit('duplicate')
                await this.$store.dispatch('task_priorities/store', { form: this.form })
                toastr.success('Task duplicated')
            } else {

                this.form.title = this.task.title
                this.form.assigned_user_id = this.task.assigned_user_id
                this.form.priority = this.task.priority
                this.form.start_date = this.task.start_date
                this.form.color = this.task.color
                this.form.sort = parseFloat(this.task.sort) + 0.0001

                await this.$store.dispatch('tasks/store', { form: this.form })
                toastr.success('Task duplicated')
                this.$emit('duplicate')
            }
        }
    }
}
</script>