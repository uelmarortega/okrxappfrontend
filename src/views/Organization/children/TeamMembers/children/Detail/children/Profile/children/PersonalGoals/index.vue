<template>
    <div>
      <label class="text-gray-800" style="font-size: 15px">
        Personal Goals
      </label>
    </div>
  </template>
  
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