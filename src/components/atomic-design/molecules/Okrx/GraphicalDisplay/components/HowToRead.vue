<template>
  <div v-if="okrx.scoreboard_type === 'lag'">
    <h6 class="dark:text-black-400">How to Read</h6>
    <div class="rounded border bg-white dark:bg-black-900 dark:border-gray-600 p-4">
      <div class="flex text-xs">
        <div class="grow">
          <div class="legend-line waypoint mb-2"></div>
          Waypoints
        </div>
        <div class="grow" v-if="okrx.enable_stretch_target">
          <div class="legend-line stretch-target mb-2"></div>
          Stretch Target
        </div>
        <div class="grow">
          <div class="legend-line bg-danger mb-2"></div>
          <div>
            More than 20% below target
          </div>
        </div>
        <div class="grow">
          <div class="legend-line bg-[#f6c23e] mb-2"></div>
          <div>
            0-20% below target
          </div>
        </div>
        <div class="grow">
          <div class="legend-line bg-success mb-2"></div>
          Meet target
        </div>
        <div class="grow" v-if="okrx.enable_stretch_target">
          <div class="legend-line exceed-target mb-2"></div>
          Meet or Exceed Stretch Target
        </div>
      </div>
    </div>
  </div>
  <div v-else>
    <h6 class="dark:text-black-400">How to Read</h6>
    <div class="rounded border bg-white dark:bg-black-900 dark:border-gray-600 p-3">
      <div class="flex text-xs">
        <div class="grow">
          <div class="legend-line waypoint mb-2"></div>
          Waypoints
        </div>
        <div class="grow">
          <div class="legend-line lower-limit mb-2"></div>
          Lower limit value
        </div>
        <div class="grow">
          <div class="legend-line bg-primary mb-2"></div>
          Upper limit value
        </div>
        <div class="grow">
          <div class="legend-line bg-danger mb-2"></div>
          <ul class="pl-0" v-if="okrx.enable_lower_upper_limits">
            <li>
              20% below the lower limit
            </li>
            <li>
              More than 20% higher than the upper limit
            </li>
          </ul>
          <div v-else>
            More than 20% below target
          </div>
        </div>
        <div class="grow">
          <div class="legend-line bg-[#f6c23e] mb-2"></div>
          <ul class="pl-0" v-if="okrx.enable_lower_upper_limits">
            <li>
              0-20% below the lower limit
            </li>
            <li>
              0-20% higher than the upper limit
            </li>
          </ul>
          <div v-else>
            0-20% below target
          </div>
        </div>
        <div class="grow">
          <div class="legend-line bg-success mb-2"></div>
          Meet target
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    okrx: {
      type: Object,
      required: true
    }
  }
}
</script>
<style lang="scss" scoped>
.legend-line {
  height: 3px;
  width: 30px;

  &.waypoint {
    background: #6189DA;
  }

  &.stretch-target {
    background: #c151f5;
  }

  &.exceed-target {
    background: #08c067;
  }

  &.waypoint {
        background: #9b9b9b;
    }

    &.lower-limit {
        background: #98c7fd;
    }
}
</style>