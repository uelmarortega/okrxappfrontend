<template>
    <b-dropdown variant="light" menu-class="border-0 shadow-sm py-0" toggle-class="btn option-item flex align-items-center text-decoration none" no-caret dropright boundary="viewport">
        <template v-slot:button-content>
            <i class="fa-light fa-calendar-lines-pen mr-2"></i>
            Move to date

            <div class="ml-auto text-muted">
                <i class="fa-solid fa-angle-right"></i>
            </div>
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
            <v-calendar class="border-0" @dayclick="$event => { dayClicked($event);}" :from-date="selectedDate" is-expanded :attributes="attrs"/>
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
    },
    data: () => ({
        selectedDate: null,
        form: new Form({
            priority_date: null
        })
    }),
    methods: {
        dayClicked(date) {
            this.selectedDate = date.date
            this.form.priority_date = format(this.selectedDate, 'yyyy-MM-dd')
        },
        submit() {
            this.form.start_date = this.form.priority_date

            this.$store.dispatch('tasks/update', {
                task_id: this.task.task_id,
                form: this.form
            })
            .then(() => {
                this.$emit('close')
                toastr.success('Task transferred successfully')
            })
        }
    },
    beforeMount() {
        this.selectedDate = parseISO(this.task.start_date)
    }
}
</script>