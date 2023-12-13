<template>
  <div class="p-4">
    <div class="container" v-if="oneOnOne">
      <div class="text-lg font-semibold mb-5">1:1 Meeting Room History</div>

      <div class="mb-5">
        <div class="content">
          <div class="line-nav flex border-b">
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="view == 'overview' ? 'active text-primary border-b-2 border-primary' : 'text-gray-500'"
              @click="view = 'overview'">Overview</div>
            <div class="nav-item px-3 py-2 cursor-pointer"
              :class="view == 'history' ? 'active text-primary border-b-2 border-primary' : 'text-gray-500'"
              @click="view = 'history'">History</div>
          </div>

          <div class="py-3 pt-5">
            <Detail v-if="view == 'overview'" :oneOnOne="oneOnOne" />
            <History v-if="view == 'history'" :oneOnOne="oneOnOne" />
          </div>
        </div>
      </div>
    </div>
    <div v-else class="absolute-center text-center">
      <LoaderPlaceholder />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// relative components
import Detail from './components/Detail/index.vue'
import History from './components/History/index.vue'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';

defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

const view = ref('overview')
</script>