<template>
  <div class="relative">
    <div ref="waypoints-table" class="waypoints-table rounded border">
      <thead>
        <tr class="rounded-top">
          <td class="border-b border-r">Date (X axis)</td>
          <td class="border-b border-r">Values Acquired (Y axis)</td>
          <td class="border-b">Target Value</td>
        </tr>
      </thead>
      <tbody>
        <waypoint-item @create="addWaypoint" @addEmptyRow="addWaypoint({ sort: waypoints.length })"
          @remove="removeWaypoint" :waypoints="sortedWaypoints" :targetValue="kpi.target_value"
          :startDate="kpi.start_date" :endDate="kpi.end_date" :tableWidth="tableWidth" :waypoint="waypoint"
          :tempId="tempId" v-for="(waypoint, index) in waypoints" :key="waypoint.kpi_waypoint_id" :index="index" />
      </tbody>
    </div>
    <button @click="addWaypoint({ index: waypoints.length, sort: waypoints.length })"
      class="text-primary px-3 py-1.5 text-base">
      + Add Row
    </button>
  </div>
</template>
<script>
// npm dependencies
import { format } from 'date-fns'
import { parseISO } from 'date-fns/fp'
// import Swal from 'sweetalert2'

// local components
import WaypointItem from './components/WaypointItem'

// lib
// import Form from '@/lib/Form'

// store
import { kpiWaypointStore } from '@/stores/kpi/kpi_waypoint'

// composables
import useFloat from '@/composables/utils/useFloat'

export default {
  props: {
    kpi: {
      type: Object,
      required: true
    }
  },
  computed: {
    startDate() {
      return format(parseISO(this.kpi.start_date), 'yyyy-MM-dd')
    },
    endDate() {
      return format(parseISO(this.kpi.end_date), 'yyyy-MM-dd')
    },
    sortedWaypoints() {
      return [...this.waypoints].sort((a, b) => parseISO(a.target_date).getTime() - parseISO(b.target_date).getTime())
    },
    initialWaypoints() {
      return [
        {
          sort: 0,
          target_date: this.startDate,
          value: null,
          target_value: null,
          temp_id: new Date().getTime() + 'first'
        },
        {
          sort: 1,
          target_date: this.endDate,
          value: null,
          target_value: null,
          temp_id: new Date().getTime() + 'last'
        }
      ]
    },
    // @vue-ignore
    waypointStartDate() {
      if (this.validWaypoints.length > 0) {
        return this.validWaypoints[0].target_date
      }
      return
    },
    // @vue-ignore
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
    async addWaypoint(waypoint) {
      // var form = new Form({
      //   ...waypoint,
      //   kpi_id: this.kpi.kpi_id,
      // })
      // this.isBusy = true

      // // await this.sortSiblings(waypoint)

      // kpiWaypointStore().post(this.form).then((data) => {
      //   this.isBusy = false
      //   this.tempId = data.kpi_waypoint_id
      // })
      this.tempId = new Date().getTime()
      waypoint.temp_id = this.tempId

      this.waypoints.splice(waypoint.index, 0, waypoint)
    },
    tableResizeEventHandler() {
      this.tableWidth = jQuery(this.$refs['waypoints-table']).width()
      console.log("table width:::", this.tableWidth)
    },
    removeWaypoint(waypoint) {
      // Swal.fire({
      //   title: `Remove Waypoint`,
      //   text: 'Are you sure?',
      //   icon: 'warning',
      //   showCancelButton: true,
      //   confirmButtonColor: '#3085d6',
      //   cancelButtonColor: '#d33',
      //   confirmButtonText: 'Confirm',
      //   showLoaderOnConfirm: true,
      //   allowOutsideClick: () => !Swal.isLoading()
      // }).then((result) => {
      //   if (result.isConfirmed) {
      //     Swal.close()
      //     kpiWaypointStore().delete(this.kpi.kpi_waypoint_id)
      //   }
      // })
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
    sortSiblings(waypoint) {
      var siblings_below = this.waypoints.filter(i => i.sort >= waypoint.sort)

      var sort_data = siblings_below.map(item => {
        return {
          kpi_waypoint_id: item.kpi_waypoint_id,
          sort: useFloat().customParseFloat(item.sort) + 1
        }
      })

      return kpiWaypointStore().sort({
        sort_data: sort_data
      })
    },
  },
  data: () => ({
    tempId: null,
    waypoints: [],
    isAdding: false,
    tableWidth: '764.8',
  }),
  mounted() {

    setTimeout(() => {
      this.tableWidth = jQuery(this.$refs['waypoints-table']).width()
    }, 500)

    window.addEventListener('resize', this.tableResizeEventHandler)
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.tableResizeEventHandler)
  },
  watch: {
    // waypoints: function () {
    //   this.kpi.waypoints = this.waypoints
    // },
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
        if (this.waypointStartDate != this.kpi.start_date) {
          this.kpi.start_date = this.waypointStartDate
        }
      }
    },
    waypointEndDate: function () {
      if (this.validWaypoints.length > 1) {
        if (this.waypointEndDate != this.kpi.end_date) {
          this.kpi.end_date = this.waypointEndDate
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

  thead {
    tr {
      background: #f3f4f7;
    }
  }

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
      background: #1560F6;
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