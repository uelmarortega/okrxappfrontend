<template>
  <div class="whitespace-nowrap">
    <day
      :day="day"
      :readOnly="readOnly"
      :active="isActive(day)"
      @click.native="setAsActive(day)"
      v-for="day in days"
      :key="day.alias"
    />
  </div>
</template>

<script>
// local components
import Day from './components/Day'

export default {
  components: {
    Day
  },
  props: {
    value: {},
    readOnly: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    days: [
      { alias: 'M', name: 'Monday', day_of_week: 'day-2' },
      { alias: 'T', name: 'Tuesday', day_of_week: 'day-3' },
      { alias: 'W', name: 'Wednesday', day_of_week: 'day-4' },
      { alias: 'Th', name: 'Thursday', day_of_week: 'day-5' },
      { alias: 'F', name: 'Friday', day_of_week: 'day-6' },
      { alias: 'Sa', name: 'Saturday', day_of_week: 'day-7' },
      { alias: 'Su', name: 'Sunday', day_of_week: 'day-1' }
    ]
  }),
  computed: {
    _days() {
      if (this.propValue) {
        return this.propValue || []
      }

      return []
    },
    propValue() {
      if (typeof this.value == 'object') {
        return this.value
      }

      return {}
    }
  },
  methods: {
    isActive(day) {
      if (this._days && Array.isArray(this._days)) {
        return this._days.find((i) => i.alias == day.alias) != null
      }
    },
    setAsActive(day) {
      if (!this.readOnly) {
        var days = [...this._days]

        if (this.isActive(day)) {
          days = days.filter((i) => i.alias != day.alias)
        } else {
          days.push(day)
        }

        // this.$emit('input', { ...this.propValue, days: days })
      }
    }
  }
}
</script>
