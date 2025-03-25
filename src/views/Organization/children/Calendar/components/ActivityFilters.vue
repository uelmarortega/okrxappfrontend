<template>
  <div class="activities-filter p-3">
    <div class="dark:text-black-400">Activities</div>
    <div class="py-3">
      <div class="flex w-full items-center mb-3">
        <Switch v-model="filter.showHuddles">Daily Huddles</Switch>
        <div class="ml-auto">
          <div class="color-palette huddle"></div>
        </div>
      </div>

      <div class="flex w-full items-center mb-3">
        <Switch v-model="filter.showOneOnOnes">1:1 Meetings</Switch>
        <div class="ml-auto">
          <div class="color-palette one_on_one"></div>
        </div>
      </div>

      <div class="flex w-full items-center mb-3">
        <Switch v-model="filter.showRetrospectives">Sprint Retrospectives</Switch>
        <div class="ml-auto">
          <div class="color-palette retrospective"></div>
        </div>
      </div>

      <div class="flex w-full items-center mb-3">
        <Switch v-model="filter.showWinWinReports">WIN:WIN Agreements</Switch>
        <div class="ml-auto">
          <div class="color-palette win_win_report"></div>
        </div>
      </div>

      <div class="flex w-full items-center mb-3">
        <Switch v-model="filter.showReportOuts">Report Outs</Switch>
        <div class="ml-auto">
          <div class="color-palette report_out"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//common components
import Switch from '@/components/atomic-design/atoms/Switch.vue'

defineProps({
  filter: {
    type: Object,
    required: true
  },
})

</script>

<style lang="scss" scoped>
.color-palette {
  height: 15px;
  width: 15px;
  border-radius: 3px;
  border: 1px solid #4D11F6;
  background: #4d11f62e;

  &.huddle {
    border: 1px solid #4D11F6;
    background: #4d11f62e;
  }

  &.one_on_one {
    border: 1px solid #c252f6;
    background: #c252f642;
  }

  &.retrospective {
    border: 1px solid #ff8a3c;
    background: #ff8a3c42;
  }

  &.win_win_report {
    border: 1px solid #34d188;
    background: #34d18842;
  }

  &.report_out {
    border: 1px solid #ff4e66;
    background: #fe4e6647;
  }
}
</style>
