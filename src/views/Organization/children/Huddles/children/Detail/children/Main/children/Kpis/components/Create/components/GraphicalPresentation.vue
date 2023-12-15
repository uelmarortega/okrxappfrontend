<template>
  <div>
    <div class="chart-container px-5">
      <canvas ref="canvas" aria-label="Way Point Chart" role="img"></canvas>
    </div>
    <HowToReadGuide />
  </div>
</template>
<script>
// npm dependencies
import Chart from 'chart.js/auto'
import { differenceInDays, parseISO } from 'date-fns'
import 'chartjs-adapter-date-fns'

// relative components
import HowToReadGuide from './HowToReadGuide.vue'

// composables
import useFloat from '@/composables/utils/useFloat'

export default {
  props: {
    form: {
      type: Object,
      required: true
    }
  },
  components: {
    HowToReadGuide
  },
  computed: {
    waypoints() {
      return this.form.waypoints.filter(i => i.target_date).sort((a, b) => parseISO(a.target_date).getTime() - parseISO(b.target_date).getTime())
    },
    validWaypoints() {
      return this.waypoints.filter(i => !isNaN(useFloat().customParseFloat(i.target_value)))
    },
    chartConfig() {
      var config = {
        type: 'line',
        data: {
          datasets: this.chartDatasets
        },
        options: {
          maintainAspectRatio: false,
          responsive: true,
          chartArea: {
            backgroundColor: '#f3f7fa'
          },
          legend: {
            position: 'bottom',
          },
          tooltips: {
            mode: 'index',
            intersect: false,
          },
          hover: {
            mode: 'nearest',
            intersect: true
          },
          scales: {
            x: {
              display: true,
              type: 'time',
              time: {
                // unit: 'month',
                displayFormats: {
                  week: 'MMM dd, yyyy'
                },
              },
            },
            y: {
              display: true,
              ticks: {
                beginAtZero: true
              },
              gridLines: {
                display: false,
              },
            },
          },
          animation: false,
          plugins: {
            legend: {
              position: 'bottom',
              display: false,
            },
          }
        }
      }

      return config
    },
    valuesDataset() {
      return this.waypoints.filter(i => !isNaN(useFloat().customParseFloat(i.value))).map(i => {
        return {
          y: i.value,
          x: i.target_date,
          ...this.calculateTolerance(i)
        }
      })
    },
    targetValuesDataset() {
      return this.validWaypoints.map(i => {
        return {
          y: i.target_value,
          x: i.target_date
        }
      })
    },
    chartDatasets() {
      var datasets = [
        {
          lineTension: 0,
          data: this.valuesDataset,
          fill: true,
          pointBackgroundColor: this.valuesDataset.map(i => i.color),
          segment: {
            borderColor: this.returnSegmentBorderColor,
            backgroundColor: this.returnSegmentBackgroundColor
          }
        },
        {
          backgroundColor: '#6189DA',
          borderColor: '#6189DA',
          lineTension: 0,
          data: this.targetValuesDataset,
          fill: false,
        }
      ]

      return datasets
    },
    firstWaypoint() {
      if (this.validWaypoints.length > 0) {
        return this.validWaypoints[0]
      }
      return
    },
    lastWaypoint() {
      if (this.validWaypoints.length > 0) {
        return this.validWaypoints[this.validWaypoints.length - 1]
      }
      return
    }
  },
  data: () => ({
    lineChart: null,
    scoreboardEntries: [],
    tolerance_from: 0,
    tolerance_to: 20
  }),
  methods: {
    calculateTolerance(data) {
      var tolerance = 0

      if (!data.target_value && this.validWaypoints.length > 0) {
        var current_timestamp = parseISO(data.target_date).getTime()
        var target_value = null
        var starting_value = null
        var end_date = null
        var start_date = null
        var start_waypoint = null
        var target_waypoint = null

        this.validWaypoints.map((i, index) => {
          var date = parseISO(i.target_date)
          if (date.getTime() >= current_timestamp && !target_waypoint) {
            target_waypoint = i
            if (index > 0) {
              var waypoint = this.validWaypoints[index - 1]

              if (parseISO(waypoint.target_date).getTime() <= parseISO(data.target_date)) {
                start_waypoint = waypoint
              }
            }
          }
        })

        if (target_waypoint && start_waypoint) {
          starting_value = start_waypoint.target_value
          start_date = start_waypoint.target_date
          target_value = target_waypoint.target_value
          end_date = target_waypoint.target_date

          var sd_ed_days_diff = differenceInDays(parseISO(start_date), parseISO(end_date))
          var target_overall_increment = target_value - starting_value

          var daily_target_increment = target_overall_increment != 0 ? target_overall_increment / sd_ed_days_diff : 0


          var progress_entry_date = parseISO(data.target_date)
          end_date = parseISO(end_date)

          if (end_date.getTime() < progress_entry_date.getTime()) {
            progress_entry_date = end_date
          }

          var sd_cd_days_diff = differenceInDays(parseISO(start_date), progress_entry_date)

          var current_target = sd_cd_days_diff * daily_target_increment
          current_target = parseFloat(current_target) + parseFloat(starting_value)
        } else {
          var waypoint = this.validWaypoints[this.validWaypoints.length - 1]

          if (parseISO(waypoint.target_date).getTime() < parseISO(data.target_date)) {
            current_target = waypoint.target_value
          }
        }

        let target_diff = 0

        if (current_target && current_target - data.value != 0) {
          if (this.firstWaypoint && this.lastWaypoint && parseFloat(this.firstWaypoint.target_value) > parseFloat(this.lastWaypoint.target_value)) {
            target_diff = data.value - current_target

            tolerance = (target_diff / current_target) * 100
          } else {
            target_diff = current_target - data.value
            tolerance = (target_diff / current_target) * 100
          }
        }
      } else {
        var diff = data.target_value - data.value
        tolerance = (diff / data.target_value) * 100
      }

      if (tolerance <= 0) {
        return { color: '#0be881', tolerance, background: '#2cef905c' }
      } else if (tolerance >= 0 && tolerance <= 20) {
        return { color: '#f6c23e', tolerance, background: '#f6c23e78' }
      } else {
        return { color: '#ff5e57', tolerance, background: '#ff5e577a' }
      }
    },
    returnSegmentBorderColor(ctx) {
      return ctx.p1.raw.color
    },
    returnSegmentBackgroundColor(ctx) {
      return ctx.p1.raw.background
    }
  },
  mounted() {
    var ctx = this.$refs.canvas.getContext('2d');
    this.lineChart = new Chart(ctx, this.chartConfig);
  },
  watch: {
    chartConfig() {
      this.lineChart.data.datasets = this.chartDatasets

      this.lineChart.update();
    }
  }
}
</script>
<style lang="scss" scoped>
.chart-container {
  height: 200px;
}
</style>
<style lang="scss">
#chartjs-tooltip {
  opacity: 1;
  position: absolute;
  background: rgba(0, 0, 0, .7);
  color: white;
  border-radius: 3px;
  pointer-events: none;
  transform: translate(-50%, 0);
  white-space: nowrap;
  transition: all .1s ease;
}
</style>