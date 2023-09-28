<template>
  <div>
    <div class="p-4">
      OKRx Scoreboards
    </div>
    
    <div class="p-4">
      <div>
        <span class="text-sm"> Reference Scoreboards </span>
      </div>
      <OkrxDisplays class="mt-3" :okrxDisplayableId="huddle.huddle_id" okrxDisplayableType="huddle" :okrxDisplayType="OkrxDisplayType.Reference" />
    </div>

    <div class="border-t p-4">
      <div>
        <span class="text-sm"> Team Scoreboards </span>
      </div>
      <OkrxDisplays class="mt-3" :okrxDisplayableId="huddle.huddle_id" okrxDisplayableType="huddle" :okrxDisplayType="OkrxDisplayType.Team" />
    </div>

    <div class="border-t p-4">
      <div>
        <span class="text-sm"> Individual Scoreboards </span>
      </div>
      <OkrxDisplays class="mt-3" :okrxDisplayableId="huddle.huddle_id" okrxDisplayableType="huddle" :okrxDisplayType="OkrxDisplayType.User" :ownerId="huddleUserStore().current_user_id" />
    </div>
  </div>
</template>
<script setup lang="ts">
// enum
import OkrxDisplayType from "@/enum/modules/okrx/OkrxDisplayType";

// common components
import OkrxDisplays from '@/components/atomic-design/molecules/Okrx/OkrxDisplays/index.vue';
import { huddleUserStore } from "@/stores/huddle/huddle_user";

const props = defineProps({
  huddle: {
    type: Object,
    required: true
  }
})
</script>