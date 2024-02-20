<template>
    <b-dropdown ref="dropdown" variant="link" menu-class="border-0 shadow-sm py-0" toggle-class="btn text-decoration-none text-dark p-0 px-1" no-caret dropright>
        <template v-slot:button-content>
            <i class="fa-light fa-calendar-lines-pen"></i>
        </template>
        <b-dropdown-form @submit.stop.prevent="() => {}" form-class="p-0 rounded">
            <div class="border-bottom p-2 px-3 flex">
                Move to date

                <div v-if="form.priority_date" class="ml-auto">
                    <button @click="submit" class="btn btn-sm btn-primary rounded-pill">
                        <b-spinner v-if="form.busy" small class="mr-2" />
                        Submit
                    </button>
                </div>
            </div>
            <v-calendar class="border-0" @dayclick="$event => { dayClicked($event);}" :from-date="selectedDate" is-expanded :attributes="attrs" :minDate="minDate"/>
        </b-dropdown-form>
    </b-dropdown>
</template>
<script>
import { format, parseISO } from 'date-fns';
import { mapGetters } from 'vuex';

export default {
    props: {
        task: {
            type: Object,
            required: true,
        },
        taskPriority: {
            type: Object,
        }
    },
    computed: {
        ...mapGetters({
            huddle: 'huddles/current_huddle'
        }),
        attrs() {
            return [
                {
                    highlight: {
                        color: 'gray',
                        fillMode: 'light',
                        contentClass: '',
                    },
                    dates: new Date(),
                },
                {
                    highlight: {
                        color: 'gray',
                        fillMode: 'light',
                        contentClass: 'bg-success text-white',
                    },
                    dates: this.selectedDate,
                },
            ]
        },
        minDate() {
            if(this.taskPriority) {
                return format(new Date, 'yyyy-MM-dd')
            }
        },
    },
    data: () => ({
        selectedDate: null,
        form: new Form({
            priority_date: null
        })
    }),
    methods: {
        dayClicked(date) {
            if(date.date.getTime() >= parseISO(this.minDate).getTime() || !this.taskPriority) {
                this.selectedDate = date.date
                this.form.priority_date = format(this.selectedDate, 'yyyy-MM-dd')
            }
        },
        submit() {
            if(this.taskPriority) {
                this.form.huddle_id = this.huddle.huddle_id
                this.form.task_id = this.taskPriority.task_id
                this.form.priority = this.taskPriority.priority

                this.$store.dispatch('task_priorities/moveTaskPriorityToAnotherDate', {
                    form: this.form,
                })
                .then(() => {
                    this.$refs.dropdown.hide()
                    this.$emit('close')
                })
            } else {
                this.form.start_date = this.form.priority_date

                this.$store.dispatch('tasks/update', {
                    task_id: this.task.task_id,
                    form: this.form
                })
                .then(() => {
                    this.$refs.dropdown.hide()
                    this.$emit('close')
                })
            }
        }
    },
    beforeMount() {
        this.selectedDate = parseISO(this.taskPriority?.priority_date || this.task.start_date)
    }
}
</script>