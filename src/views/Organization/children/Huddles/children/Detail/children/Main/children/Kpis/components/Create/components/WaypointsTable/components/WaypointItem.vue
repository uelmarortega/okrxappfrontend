<template>
  <tr class="waypoint-create-form text-center">
    <td class="border-r border-b dark:text-black-400 dark:border-r-gray-700 dark:border-b-gray-600 relative">
      <div v-if="index == 0" @click="$emit('create', { index })" class="add-btn add-top"
        :style="`width: ${tableWidth}px`">
        <div class="line"></div>
        <button class="btn text-white bg-primary p-1.5 py-0.5 text-base rounded-full">+</button>
      </div>
      <div class="delete-btn">
        <button @click="remove" class="p-0 text-danger dark:bg-black-900">
          <Fa :icon="['fal', 'trash-alt']"></Fa>
        </button>
      </div>
      <input :min="minDate" :max="maxDate" v-model="form.target_date" type="date" class="text-center dark:bg-black-900 dark:text-white" :style="{ 'color-scheme': isDark ? 'dark' : 'light' }">
      <div v-if="canAddBelow" @click.prevent="addWaypointBelow" class="add-btn" :style="`width: ${tableWidth}px`">
        <div class="line"></div>
        <button class="btn text-white bg-primary p-1.5 py-0.5 text-base rounded-full">+</button>
      </div>
    </td>
    <td class="border-r border-b dark:text-black-400 dark:border-r-gray-700 dark:border-b-gray-600">
      <div :title="!form.target_date ? 'Date is required' : ''">
        <input v-model="form.value" type="number" class="text-center dark:bg-black-900 dark:text-black-400" :class="'inputV_' + form.target_date"
          @click="focusEventHandler(form.target_date)" @mouseup="blurEventHandler(form.target_date)">
      </div>
    </td>
    <td class="border-b">
      <div :title="!form.target_date ? 'Date is required' : ''">
        <input v-model="form.target_value" type="number" class="text-center dark:bg-black-900 dark:text-black-400" :class="'inputT_' + form.target_date"
          @click="focusEventHandler(form.target_date)" @mouseup="blurEventHandler(form.target_date)">
      </div>
    </td>
  </tr>
</template>
<script>
// npm dependencies
import { addDays, format, subDays, differenceInDays } from 'date-fns'
import { parseISO } from 'date-fns/fp'
import useFloat from '@/composables/utils/useFloat'
import { useThemeStore } from '@/stores/theme/theme'

export default {
  props: {
    waypoint: {
      type: Object,
      required: true
    },
    waypoints: {
      type: Array,
      required: true
    },
    tempId: {
      type: Number,
    },
    tableWidth: {
      type: String
    },
    startDate: {
      type: String
    },
    endDate: {
      type: String
    },
    targetValue: {
      required: true
    },
    index: {
      type: Number
    }
  },
  computed: {
    // // @vue-ignore
    // minDate() {
    //   return addDays(parseISO(this.startDate), 1)
    // },
    // // @vue-ignore
    // maxDate() {
    //   return parseISO(this.endDate)
    // },
    canAddBelow() {
      var date_a, date_b

      if (this.waypoints.length > 1 && this.index != this.waypoints.length - 1) {
        var _waypoint = this.waypoints[this.index + 1]
        date_a = parseISO(this.form.target_date)
        date_b = parseISO(_waypoint.target_date)
      } else {
        date_a = parseISO(this.form.target_date)
        date_b = parseISO(this.endDate)
      }

      var date_diff = differenceInDays(date_b, date_a)

      return date_diff > 1 || this.index == this.waypoints.length - 1
    },
    formWaypointString() {
      return this.form.target_date + '-' + this.form.value + '-' + this.form.target_value
    },
    waypointString() {
      return this.waypoint.target_date + '-' + this.waypoint.value + '-' + this.waypoint.target_value
    },
    // @vue-ignore
    previousWaypoint() {
      if (this.index > 0) {
        for (var i = this.index - 1; i > -1; i--) {
          if (this.waypoints[i].target_date) {
            return this.waypoints[i]
          }
        }
      }
      return
    },
    // @vue-ignore
    nextWaypoint() {
      if (this.index < this.waypoints.length - 1) {
        for (var i = this.index + 1; i < this.waypoints.length; i++) {
          if (this.waypoints[i].target_date) {
            return this.waypoints[i]
          }
        }
      }
      return
    },
    // @vue-ignore
    minDate() {
      if (this.previousWaypoint?.target_date) {
        var date = addDays(parseISO(this.previousWaypoint.target_date), 1)

        return format(date, 'yyyy-MM-dd')
      }
      return
    },
    // @vue-ignore
    maxDate() {
      if (this.nextWaypoint?.target_date) {
        var date = subDays(parseISO(this.nextWaypoint.target_date), 1)

        return format(date, 'yyyy-MM-dd')
      }
      return
    },
    isDark() {
      return useThemeStore().theme === "dark"
    }
  },
  data: () => ({
    form: new Form({
      target_date: null,
      value: 0,
      target_value: null,
    }),
  }),
  methods: {
    remove() {
      this.$emit('remove', this.waypoint)
    },
    addWaypointBelow() {
      var waypoint = {}

      if (this.index == this.waypoints.length - 1) {
        this.$emit('addEmptyRow')
        return false
      } else {
        var next_waypoint = this.nextWaypoint
        var date_diff = differenceInDays(parseISO(next_waypoint.target_date), parseISO(this.waypoint.target_date))
        var value_diff = parseFloat(next_waypoint.value) - parseFloat(this.waypoint.value)
        var target_value_diff = parseFloat(next_waypoint.target_value) - parseFloat(this.waypoint.target_value)

        if (date_diff <= 1) {
          return false
        }

        waypoint.target_date = format(addDays(parseISO(this.waypoint.target_date), (date_diff / 2)), 'yyyy-MM-dd')
        if (!isNaN(value_diff)) {
          waypoint.value = useFloat().customParseFloat(this.waypoint.value) + (value_diff / 2)
        } else {
          waypoint.value = ""
        }

        if (!isNaN(target_value_diff)) {
          waypoint.target_value = useFloat().customParseFloat(this.waypoint.target_value) + (target_value_diff / 2)
        } else {
          waypoint.target_value = ""
        }

        waypoint.index = this.index + 1
      }

      this.$emit('create', waypoint)
    },
    focusEventHandler: function (data) {
      if (data) {
        $('inputV_' + data).trigger("focus");
      }
    },
    blurEventHandler: function (data) {
      if (data) {
        $('inputT_' + data).trigger("blur");
      }
    }
  },
  mounted() {
    if (this.waypoint.temp_id == this.tempId) {
      this.$el.getElementsByTagName('input')[0].focus()
    }
  },
  watch: {
    formWaypointString: {
      handler: function () {
        this.$emit('updated', {
          ...this.waypoint,
          ...this.form
        })
      },
    },
    waypointString: {
      handler: function () {
        this.form.fill(this.waypoint)
      },
      immediate: true
    }
  }
}
</script>
<style lang="scss" scoped>
.waypoint-create-form {
  td {
    padding: 0px !important;
  }

  input {
    outline: none;
    border: none;
    padding: 5px 10px;
    width: calc(100% - 3px);

    &:focus {
      border-color: #8bdffc;
      box-shadow: 0 0 0 0.2rem rgba(15, 188, 249, 0.25);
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

  .add-top {
    top: initial;
    bottom: 100%;
    transform: translateY(50%);
  }

  .delete-btn {
    position: absolute;
    opacity: 0;
    left: 5px;
    top: 5px;
  }

  &:hover {
    .delete-btn {
      opacity: 1;
    }
  }
}
</style>