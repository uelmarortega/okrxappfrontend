<template>
  <div class="flex flex-1 relative">
    <TaskLabel />
    <div v-if="!isLoading" class="flex-1 flex backlog-list">
      <Day :ref="`backlog-${day.getTime()}`" :date="day" priority="1-big" :huddle="huddle" v-for="day in weekDays"
        :key="day.getTime()" />
    </div>
    <div v-else class="p-3 pl-10 flex-1 cursor-progress">
    </div>
  </div>
</template>
<script>
// npm dependencies
import { format } from 'date-fns';

// stores
import { taskStore } from '@/stores/task/task';
import { sessionStore } from '@/stores/session/session';

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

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
  computed: {
    queryString() {
      return this.weekDays[0].getTime() + '-' + sessionStore().meta?.current_user_id
    },
  },
  components: {
    Day,
    TaskLabel,
    LoaderPlaceholder
  },
  data: () => ({
    abortController: null,
    isLoading: true
  }),
  methods: {
    fetch() {
      if (this.abortController) {
        this.abortController.abort()
      }

      this.isLoading = true

      taskStore().get({
        params: {
          assigned_user_id: sessionStore().meta?.current_user_id,
          date_range: [
            format(this.weekDays[0], 'yyyy-MM-dd'),
            format(this.weekDays[this.weekDays.length - 1], 'yyyy-MM-dd'),
          ],
          is_not_priority: true,
          not_paginated: true
        },
        abort_controller: this.abortController,
        use_fetch_history: true
      })
        .then(() => {
          this.isLoading = false
        })
    },
    focusToInput(date) {
      this.$refs[`backlog-${date.getTime()}`][0].focusInput(date)
    }
  },
  mounted() {
    this.fetch()
  },
  watch: {
    queryString() {
      this.fetch()
    }
  }
}
</script>
<style lang="scss" scoped>
.backlog-list {
  padding-left: 30px;
  padding-bottom: 100px;
}
</style>