<template>
      <div
        v-for="(goal, index) in goals"
        :key="index"
        class="goals-list w-1/2"
      >
        <div class="view">
          <div class="flex items-center">
            <Fa :icon="['fal', 'check']" class="text-primary mr-2" />
            <p class="mb-0">
              {{ goal.goal }}
            </p>
            <Fa
              :icon="['fal', 'xmark']"
              class="ml-2 text-danger remove-btn"
              @click="remove(goal.id)"
            />
          </div>
        </div>
      </div>

</template>
<script setup lnag="ts">
import { ref } from 'vue';


const goals = ref([{id:1, goal:'hello'}])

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
</style>