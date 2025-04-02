<template>
  <div class="scale text-center">
    <div class="flex">
      <img class="mx-auto" :src="formField.icon" alt="" />
    </div>
    <div class="dark:text-black-400">
      {{ formField.name }}
    </div>
  </div>
</template>
<script>
export default {
  props: {
    formField: {
      type: Object,
      required: true
    }
  }
}
</script>
<style lang="scss" scoped>
.scale {
  width: 115px;
  height: 75px;
  border: 1px solid #e0e0e0;
  border-radius: 5px;
  padding: 10px;
  transition: all 0.3s ease;
  background-color: #ffffffad;

  &:hover {
    background: white;
    box-shadow: 0 0.125rem 0.25rem 0 rgb(11 21 62 / 20%) !important;
  }
}
</style>
