<template>
  <div class="position-relative px-3 text-center">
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
    huddle: {
      type: Object,
      required: true
    }
  },
  data: () => ({
    total_number_of_huddles: null
  }),
  computed: {
    attendanceRate() {
      if (this.huddle.present_attendances_count && this.huddle.absent_attendances_count) {
        var total_leaves = this.huddle.vacation_leave_attendances_count + this.huddle.sick_leave_attendances_count
        var attendance_rate = (this.huddle.present_attendances_count / (this.huddle.present_attendances_count + this.huddle.absent_attendances_count - total_leaves)) * 100
        return Math.round((attendance_rate + Number.EPSILON) * 100) / 100
      }
      return 0
    },
    textColor() {
      if (this.attendanceRate == 100) {
        return 'text-success'
      } else if (this.attendanceRate > 70) {
        return 'text-warning'
      } else if (this.attendanceRate > 0) {
        return 'text-danger'
      }
      return
    }
  }
}
</script>