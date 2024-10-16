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
          @remove="removeWaypoint" :waypoints="waypoints" :targetValue="kpi.target_value"
          :startDate="kpi.start_date" :endDate="kpi.end_date" :tableWidth="tableWidth" :waypoint="waypoint"
          :tempId="tempId" v-for="(waypoint, index) in waypoints" :key="waypoint.kpi_waypoint_id" :index="index" />

          <tr v-if="kpi_detail.show_total" class="text-md font-semibold relative">
            <td class="border-r border-b">
              Total
            </td>
            <td class="border-r border-b !pr-5">
              {{ valuesAcquiredTotal }}
            </td>
            <td class="border-r border-b !pr-5">
              {{ targetValueTotal }}
            </td>
          </tr>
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
import { format, parseISO } from 'date-fns'

// local components
import WaypointItem from './components/WaypointItem'

// store
import { kpiWaypointStore } from '@/stores/kpi/kpi_waypoint'
import { kpiStore } from '@/stores/kpi/kpi'

export default {
  props: {
    kpi: {
      type: Object,
      required: true
    },
    kpi_detail: {
      type: Array[{}],
      required: true
    },  
    waypoints: {
      type: Array,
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
      return this.waypoints.filter(i => i.target_date)
    },
    valuesAcquiredTotal() {
      return this.waypoints.reduce((accumulated, waypoint) => accumulated + waypoint.value, 0)
    },  
    targetValueTotal() {
      return this.waypoints.reduce((accumulated, waypoint) => accumulated + waypoint.target_value, 0)
    },  
  },
  components: {
    WaypointItem,
  },
  data: () => ({
    tempId: null,
    isAdding: false,
    tableWidth: 764.8,
  }),
  methods: {
    async addWaypoint(waypoint) {
      const form = new Form({
        kpi_id: this.kpi.kpi_id,
        value: waypoint.value,
        target_value: waypoint.target_value,
        target_date: waypoint.target_date,
      })

      this.isBusy = true

      kpiWaypointStore().post(form)
        .then((data) => {
          this.isBusy = false
          this.tempId = data.kpi_waypoint_id
        })
    },
    tableResizeEventHandler() {
      this.tableWidth = this.$refs['waypoints-table'].offsetWidth
    },
    removeWaypoint(waypoint) {
      Swal.fire({
        title: `Remove Waypoint`,
        text: 'Are you sure?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Confirm',
        showLoaderOnConfirm: true,
        allowOutsideClick: () => !Swal.isLoading()
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.close()
          kpiWaypointStore().delete(waypoint.kpi_waypoint_id)
        }
      })
    },
  },
  mounted() {
    setTimeout(() => {
      this.tableWidth = this.$refs['waypoints-table'].offsetWidth
    }, 500)

    window.addEventListener('resize', this.tableResizeEventHandler)
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.tableResizeEventHandler)
  },
  watch: {
    startDate: function () {
      if (this.validWaypoints.length > 1) {
        const first_waypoint = this.waypoints[0]
        if (first_waypoint) {
          if (this.startDate != first_waypoint.target_date) {
            const form = new Form({
              target_date: this.startDate
            })

            kpiWaypointStore().patch(first_waypoint.kpi_waypoint_id, form)
          }
        }
      }
    },
    endDate: function () {
      if (this.validWaypoints.length > 1) {
        const last_waypoint = this.waypoints[this.waypoints.length - 1]
        if (last_waypoint) {
          if (this.endDate != last_waypoint.target_date) {
            const form = new Form({
              target_date: this.endDate
            })

            kpiWaypointStore().patch(last_waypoint.kpi_waypoint_id, form)
          }
        }
      }
    },
    waypointStartDate: function () {
      if (this.validWaypoints.length > 1) {
        if (this.waypointStartDate != this.kpi.start_date) {
          const form = new Form({
            start_date: this.waypointStartDate
          })

          kpiStore().patch(this.kpi.kpi_id, form)
        }
      }
    },
    waypointEndDate: function () {
      if (this.validWaypoints.length > 1) {
        if (this.waypointEndDate != this.kpi.end_date) {
          const form = new Form({
            end_date: this.waypointEndDate
          })

          kpiStore().patch(this.kpi.kpi_id, form)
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