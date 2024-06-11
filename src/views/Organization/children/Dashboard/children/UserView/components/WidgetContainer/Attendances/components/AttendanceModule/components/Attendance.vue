<template>
  <div class="relative px-3 text-center">
    <span v-if="attendanceRate">
      <b :class="textColor">
        {{ attendanceRate + '%' }}
      </b>
    </span>
    <span v-else class="text-xs text-muted">
      Not available
    </span>
  </div>
</template>
<script>
export default {
  props: {
    module: {
      type: Object,
      required: true
    }
  },
  computed: {
    attendanceRate() {
      var completed = this.module.completed_one_on_one_sessions_count
      var total = this.module.completed_one_on_one_sessions_count + this.module.missed_one_on_one_sessions_count
      return Math.round((completed / total) * 100)
    },
    textColor() {
      const toleranceFrom = 80;
      const toleranceTo = 50;
      if (this.attendanceRate >= toleranceFrom && this.attendanceRate <= 100) {
        return 'text-success'
      } else if (this.attendanceRate >= toleranceTo && this.attendanceRate < toleranceFrom) {
        return 'text-warning'
      } else if (this.attendanceRate < toleranceTo) {
        return 'text-danger'
      }
      return
    }
  }
}
</script>