<template>
  <div class="relative">
    <div ref="waypoints-table" class="waypoints-table rounded border dark:border-gray-600">
      <thead>
        <tr class="rounded-top bg-gray-50 dark:bg-black-700 dark:text-white">
          <td class="border-b border-r dark:text-black-400 dark:border-r-gray-700 dark:border-b-gray-600">Date (X axis)</td>
          <td class="border-b border-r dark:text-black-400 dark:border-r-gray-700 dark:border-b-gray-600">Values Acquired (Y axis)</td>
          <td class="border-b dark:text-black-400 dark:border-b-gray-600">Target Value</td>
        </tr>
      </thead>
      <tbody>
        <waypoint-item @updated="waypointUpdated" @create="addWaypoint"
          @addEmptyRow="addWaypoint({ index: waypoints.length, sort: waypoints.length, value: 0, target_value: 0 })" @remove="removeWaypoint" :waypoints="sortedWaypoints"
          :targetValue="form.target_value" :startDate="form.start_date" :endDate="form.end_date" :tableWidth="tableWidth"
          :waypoint="waypoint" v-for="(waypoint, index) in waypoints" :key="waypoint.temp_id"
          :index="index" />
      </tbody>
    </div>
    <button @click.prevent="addWaypoint({ index: waypoints.length, sort: waypoints.length, value: 0, target_value: 0 })"
      class="text-primary px-3 py-1.5 text-base dark:text-white">
      + Add Row
    </button>
  </div>
</template>
<script>
// npm dependencies
import { format } from 'date-fns'
import { parseISO } from 'date-fns/fp'

// local components
import WaypointItem from './components/WaypointItem'

export default {
  props: {
    form: {
      type: Object,
      required: true
    }
  },
  computed: {
    startDate() {
      return format(parseISO(this.form.start_date), 'yyyy-MM-dd')
    },
    endDate() {
      return format(parseISO(this.form.end_date), 'yyyy-MM-dd')
    },
    sortedWaypoints() {
      return [...this.waypoints].sort((a, b) => parseISO(a.target_date).getTime() - parseISO(b.target_date).getTime())
    },
    initialWaypoints() {
      return [
        {
          sort: 0,
          target_date: this.startDate,
          value: 0,
          target_value: 0,
          temp_id: new Date().getTime() + 'first'
        },
        {
          sort: 1,
          target_date: this.endDate,
          value: 0,
          target_value: 0,
          temp_id: new Date().getTime() + 'last'
        }
      ]
    },
    waypointStartDate() {
      if (this.validWaypoints.length > 0) {
        return this.validWaypoints[0].target_date
      }
      return
    },
    waypointEndDate() {
      if (this.validWaypoints.length > 0) {
        return this.validWaypoints[this.validWaypoints.length - 1].target_date
      }
      return
    },
    validWaypoints() {
      return this.sortedWaypoints.filter(i => i.target_date)
    }
  },
  components: {
    WaypointItem,
  },
  methods: {
    addWaypoint(waypoint) {
      this.tempId = new Date().getTime()
      waypoint.temp_id = this.tempId

      this.waypoints.splice(waypoint.index, 0, waypoint)
    },
    tableResizeEventHandler() {
      this.tableWidth = jQuery(this.$refs['waypoints-table']).width()
      console.log("table width:::", this.tableWidth)
    },
    removeWaypoint(waypoint) {
      this.waypoints = this.waypoints.filter(i => i.temp_id != waypoint.temp_id)
    },
    waypointUpdated(waypoint) {
      this.waypoints = this.waypoints.map(i => {
        if (i.temp_id == waypoint.temp_id) {
          return waypoint
        }
        return i
      })
    },
  },
  data: () => ({
    waypoints: [],
    isAdding: false,
    tableWidth: '764.8',
  }),
  mounted() {

    setTimeout(() => {
      this.tableWidth = jQuery(this.$refs['waypoints-table']).width()
    }, 500)

    window.addEventListener('resize', this.tableResizeEventHandler)

    if (this.form.waypoints.length == 0) {
      this.form.waypoints = this.initialWaypoints
    }

    this.waypoints = this.form.waypoints
    this.isAdding = this.waypoints.length == 0
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.tableResizeEventHandler)
  },
  watch: {
    waypoints: function () {
      this.form.waypoints = this.waypoints
    },
    startDate: function () {
      if (this.validWaypoints.length > 1) {
        var first_waypoint = this.validWaypoints[0]
        this.waypoints = this.waypoints.map((item) => {
          if (item.target_date == first_waypoint.target_date) {
            return {
              ...item,
              target_date: this.startDate
            }
          }
          return item
        })
      }
    },
    endDate: function () {
      if (this.validWaypoints.length > 1) {
        var last_waypoint = this.validWaypoints[this.validWaypoints.length - 1]
        this.waypoints = this.waypoints.map((item) => {
          if (item.target_date == last_waypoint.target_date) {
            return {
              ...item,
              target_date: this.endDate
            }
          }
          return item
        })
      }
    },
    waypointStartDate: function () {
      if (this.validWaypoints.length > 1) {
        if (this.waypointStartDate != this.form.start_date) {
          this.form.start_date = this.waypointStartDate
        }
      }
    },
    waypointEndDate: function () {
      if (this.validWaypoints.length > 1) {
        if (this.waypointEndDate != this.form.end_date) {
          this.form.end_date = this.waypointEndDate
        }
      }
    }
  },
}
</script>
<style lang="scss" scoped>
.waypoints-table {
  display: table;
  width: 100%;
  text-align: center;

  td {
    padding: 5px 10px;
  }

  tbody {
    tr:last-child {
      td {
        border-bottom: none !important;
      }
    }
  }

  .add-btn {
    cursor: pointer;
    position: absolute;
    top: 100%;
    transform: translateY(-50%);
    width: 100%;
    height: 10px;
    opacity: 0;
    left: 0px;
    z-index: 1;

    .btn {
      top: 50%;
      transform: translateX(-50%) translateY(-50%);
      position: absolute;
      left: 0px;
      width: 20px;
      height: 20px;
    }

    .line {
      height: 2px;
      width: 100%;
      background: #4D11F6;
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
    }

    &:hover {
      opacity: 1;
    }
  }
}
</style>