<template>
  <div class="grow flex flex-col">
    <Popper ref="popper" trigger="click-to-open" :referenceProps="referenceProps" placement="top">
      <template #trigger>
        <slot />
      </template>
      <template #default="{ close }">
        <div class="w-[200px]">
          <div class="flex items-center p-2 !py-0">
            <h6 class="mb-0 font-semibold text-ellipsis overflow-hidden whitespace-nowrap dark:text-white">
              Team Members
            </h6>
            <div class="ml-auto flex">
              <button @click="close" class="p-2 dark:text-black-400 dark:hover:text-white">
                <Fa :icon="['fal', 'close']" />
              </button>
            </div>
          </div>

          <div class="px-2">
            <InfiniteScroll :store="huddleUserStore()" :query="query" :identifier-field="'huddle_user_id'"
              class="max-h-[220px] bg-white w-full">
              <template v-slot:body="item">
                <div class="flex mb-2 items-center">
                  <div>
                    <UserAvatar :user="item.user" />
                  </div>
                  <div class="ml-3 w-[130px]">
                    <div class="text-ellipsis whitespace-nowrap overflow-hidden dark:text-white">{{ item.user.profile?.full_name }}
                    </div>
                  </div>
                </div>
              </template>
            </InfiniteScroll>
          </div>
        </div>
      </template>
    </Popper>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted, watch } from 'vue';

// types
import type { Huddle } from '@/types/Huddle/Huddle';

// common components
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'
import Popper from '@/components/atomic-design/atoms/Popper.vue';
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import { huddleUserStore } from '@/stores/huddle/huddle_user';

const props = defineProps({
  referenceProps: {
    type: Object,
    default: () => ({})
  },
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

const query = computed(() => ({
  huddle_id: props.huddle.huddle_id,
  eager_loads: ['user.profile'],
}));

// state
const popper = ref<InstanceType<typeof Popper>>()
async function fetch() {
  huddleUserStore().get({
    params: {
      huddle_id: props.huddle.huddle_id
    }
  }).then(() => { })
}


onMounted(() => {
  fetch()
})

watch(
  () => props.huddle.huddle_id,
  (newVal) => {
    query.value.huddle_id = newVal;
  }
);

</script>