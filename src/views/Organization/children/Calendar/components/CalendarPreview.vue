<template>
  <div>
    <v-calendar
      ref="v-calendar"
      class="custom-calendar border-none"
      style="width: 100%"
      is-expanded
    ></v-calendar>
  </div>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped>
.custom-calendar {
  border: initial !important;
}
</style>
