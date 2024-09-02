<template>
  <div>
    <div class="timestamp">
      <span class="!bg-gray-200 rounded text-gray-500 !p-1 !px-2">
        {{ timestamp }}
      </span>
    </div>

    <div class="py-4">
      <Item />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted } from 'vue'
import { isSameDay, isYesterday, format, isSameYear } from 'date-fns';

// enums
import Model from '@/enum/modules/Model';

// relative components
import Item from './components/Item.vue'


const timestamp = computed(() => {
  var date = new Date; // props date

  if (isSameDay(date, new Date())) {
    return 'Today';
  } else if (isYesterday(date, new Date())) {
    return 'Yesterday'
  } else if (isSameYear(date, new Date())) {
    return format(date, 'eeee, MMMM do')
  } else {
    return format(date, 'eeee, MMMM do, yyyy')
  }
})

</script>

<style lang="scss" scoped>
.timestamp {
  position: relative;

  span {
    position: relative;
    padding: 0 10px;
    background-color: #fff;
    z-index: 1;
  }

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    width: 100%;
    height: 0.5px;
    background-color: #e0e0e0;
  }
}
</style>