<template>
  <div class="flex flex-col dark:bg-black-700">
    <div class="flex items-center border-b dark:border-b-gray-600 px-3 py-2 font-semibold">
      <OKRx class="inline-block dark mr-2" isActive width="20" />
      <p class="dark:text-white">Scoreboards Display</p>
    </div>
    <div class="grow relative">
      <PerfectScrollbar class="!absolute w-full h-full pt-4 px-4 pb-5">
        <OkrxDisplays class="min-h-full" :okrxDisplayableId="huddle.huddle_id" okrxDisplayableType="huddle"
          :okrxDisplayType="okrxableType" :ownerId="ownerId" />
      </PerfectScrollbar>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';
import OkrxDisplayType from '@/enum/modules/okrx/OkrxDisplayType';

// stores
import { sessionStore } from '@/stores/session/session';

// common components
import OkrxDisplays from '@/components/atomic-design/molecules/Okrx/OkrxDisplays/index.vue'
import OKRx from '@/components/atomic-design/atoms/icons/huddle/OKRx.vue'

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
  okrxableType: {
    type: String as PropType<OkrxDisplayType>,
    required: true
  }
})

// computed
const ownerId = computed(() => props.okrxableType === OkrxDisplayType.User ? sessionStore().meta?.current_user_id : null)
</script>