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
        <waypoint-item @create="addWaypoint" @addEmptyRow="openModal" @remove="removeWaypoint" :waypoints="waypoints"
          :targetValue="kpi.target_value" :startDate="kpi.start_date" :endDate="kpi.end_date" :tableWidth="tableWidth"
          :waypoint="waypoint" :okrxId="kpi.okrx_id" :tempId="tempId" v-for="(waypoint, index) in waypoints" :key="waypoint.kpi_waypoint_id"
          :index="index" />

        <tr v-if="kpi_detail?.show_total" class="text-md font-semibold relative">
          <td class="border-r border-b dark:text-white dark:border-r-gray-700 dark:border-b-gray-600">
            Total
          </td>
          <td class="border-r border-b !pr-5 dark:text-black-400 dark:border-r-gray-700 dark:border-b-gray-600">
            {{ valuesAcquiredTotal }}
          </td>
          <td class="border-r border-b !pr-5 dark:text-black-400 dark:border-r-gray-700 dark:border-b-gray-600">
            {{ targetValueTotal }}
          </td>
        </tr>
      </tbody>
    </div>
    <button @click="openModal" class="text-primary px-3 py-1.5 text-base dark:text-white">
      + Add Row
    </button>
  </div>
  <AddWaypointModal ref="addWaypointModal" :kpi="kpi" :waypointCount="waypoints.length" />
</template>
<script>
// npm dependencies
import { format, parseISO } from 'date-fns'

// local components
import WaypointItem from './components/WaypointItem'
import AddWaypointModal from './components/AddWaypointModal.vue'

// store
import { okrxStore } from '@/stores/okrx/okrx';
import { okrxWaypointStore } from '@/stores/okrx/okrx_waypoint';
import { okrxEntryStore } from '@/stores/okrx/okrx_entry';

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
      let total = this.waypoints
        .filter(waypoint => waypoint.value !== "")
        .reduce((accumulated, waypoint) => {
          let waypoint_value = typeof waypoint.value === "string" ? parseFloat(waypoint.value) : waypoint.value;

          return accumulated + (isNaN(waypoint_value) ? 0 : waypoint_value)
        }, 0)

        return Math.round(total * 100) / 100
    },
    targetValueTotal() {
      let total = this.waypoints
        .filter(waypoint => waypoint.target_value !== "")
        .reduce((accumulated, waypoint) => {
          let waypoint_target_value = typeof waypoint.target_value === "string" ? parseFloat(waypoint.target_value) : waypoint.target_value;

          return accumulated + (isNaN(waypoint_target_value) ? 0 : waypoint_target_value)
        }, 0)

        return Math.round(total * 100) / 100
    },
  },
  components: {
    WaypointItem,
    AddWaypointModal
  },
  data: () => ({
    tempId: null,
    isAdding: false,
    tableWidth: 764.8,
    waypointAbortController: null,
    entryAbortController: null,
  }),
  methods: {
    addWaypoint(waypoint) {
      this.isBusy = true

      if (waypoint.target_value || waypoint.target_value === 0) {
        const waypointForm = new Form({
          okrx_id: this.kpi.okrx_id,
          name: `Waypoint ${waypoint.index}`,
          value: waypoint.target_value,
          date: waypoint.target_date,
        })

        okrxWaypointStore().post(waypointForm)
          .then((data) => {
            this.tempId = data.kpi_waypoint_id
          })
      }

      const entryForm = new Form({
        okrx_id: this.kpi.okrx_id,
        value: waypoint.value ?? 0,
        date: waypoint.target_date
      })

      okrxEntryStore().post(entryForm)
      
      this.isBusy = false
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
        confirmButtonColor: '#4D11F6',
        cancelButtonColor: '#9ca3af',
        confirmButtonText: 'Confirm',
        showLoaderOnConfirm: true,
        allowOutsideClick: () => !Swal.isLoading()
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.close()
          if (waypoint.waypoint_id) {
            let waypoint_controller = new AbortController()
            okrxWaypointStore().delete(waypoint.waypoint_id, null, waypoint_controller)
          }
          
          if (waypoint.entry_id) {
            let entry_controller = new AbortController()
            okrxEntryStore().delete(waypoint.entry_id, null, entry_controller)
          }
        }
      })
    },
    openModal() {
      this.$refs.addWaypointModal.show()
    },
  },
  mounted() {
    setTimeout(() => {
      this.tableWidth = this.$refs['waypoints-table']?.offsetWidth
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
            const form = new Form({})

            if (this.kpi.type === 'okr') {
              form.date = this.startDate
            } else {
              form.date_to = this.startDate
            }

            if (first_waypoint.waypoint_id) {
              if (this.waypointAbortController) {
                this.waypointAbortController.abort()
              }

              this.waypointAbortController = new AbortController()

              okrxWaypointStore().patch(first_waypoint.waypoint_id, form, this.waypointAbortController, true)
            }

            if (first_waypoint.entry_id) {
              if (this.entryAbortController) {
                this.entryAbortController.abort()
              }

              this.entryAbortController = new AbortController()

              okrxEntryStore().patch(first_waypoint.entry_id, form, this.entryAbortController, true)
            }
          }
        }
      }
    },
    endDate: function () {
      if (this.validWaypoints.length > 1) {
        const last_waypoint = this.waypoints[this.waypoints.length - 1]
        if (last_waypoint) {
          if (this.endDate != last_waypoint.target_date) {
            const form = new Form({})

            if (this.kpi.type === 'okr') {
              form.date = this.endDate
            } else {
              form.date_to = this.endDate
            }

            if (last_waypoint.waypoint_id) {
              if (this.waypointAbortController) {
                this.waypointAbortController.abort()
              }

              this.waypointAbortController = new AbortController()

              okrxWaypointStore().patch(last_waypoint.waypoint_id, form, this.waypointAbortController, true)
            }

            if (last_waypoint.entry_id) {
              if (this.entryAbortController) {
                this.entryAbortController.abort()
              }

              this.entryAbortController = new AbortController()

              okrxEntryStore().patch(last_waypoint.entry_id, form, this.entryAbortController, true)
            }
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

          okrxStore().patch(this.kpi.okrx_id, form)
        }
      }
    },
    waypointEndDate: function () {
      if (this.validWaypoints.length > 1) {
        if (this.waypointEndDate != this.kpi.end_date) {
          const form = new Form({
            end_date: this.waypointEndDate
          })

          okrxStore().patch(this.kpi.okrx_id, form)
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