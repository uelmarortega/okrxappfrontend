<template>
    <div>
      <label class="text-gray-800" style="font-size: 15px">
        Personal Goals
      </label>
      <div class="d-flex flex-column" style="gap: 0.5rem">
        <GoalLists />
    </div>
    </div>
  </template>
  <script setup lang="ts">
    import GoalLists from './children/GoalList.vue'

  </script>
  
  <style lang="scss" scoped>
  .goals-list {
    .remove-btn {
      cursor: pointer;
      display: none;
    }
    &:hover {
      .remove-btn {
        display: block;
      }
    }
  }
  
  .editing .view {
    display: none;
  }
  
  .editing .edit {
    display: block;
  }
  
  .edit {
    display: none;
  }
  
  .canceled {
    display: none !important;
  }
  </style>