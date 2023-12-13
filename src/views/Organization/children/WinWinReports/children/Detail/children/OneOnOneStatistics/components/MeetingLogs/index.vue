<template>
  <div>
    <div class="mb-3">
      Meeting Logs
    </div>
    <PerfectScrollbar class="left-panel" id="#left-panel"
      :style="`width: ${isShowRightPanel ? mainContentWidth + 'px' : '100%'}`">
      <div class="px-3">
        <ListView :query="query" :winWinReport="winWinReport" :oneOnOne="currentOneOnOne" @view="handleClickEvent"
          ref="list-view" />
      </div>
    </PerfectScrollbar>

    <PerfectScrollbar class="right-panel bg-white" :class="{ 'border-l border-t': isShowRightPanel }"
      :style="`left: ${isShowRightPanel ? mainContentWidth + 'px' : '100%'};`" v-show="currentOneOnOne">
      <div class="px-4 py-3">
        <div class="flex header">
          <div class="ml-auto">

            <router-link class="text-primary mr-4" v-if="currentOneOnOne"
              :to="{ name: 'one_on_one.main', params: { one_on_one_id: currentOneOnOne.one_on_one_id } }"
              v-tippy="'Go To Room'">
              <Fa class="text-primary" :icon="['fal', 'arrow-up-right-from-square']" />
            </router-link>

            <button @click="closeRightPanel" class="btn" v-tippy="'Close'">
              <Fa :icon="['fal', 'times']" class=" cursor-pointer" />
            </button>
          </div>
        </div>
        <router-view :winWinReport="winWinReport" :oneOnOne="currentOneOnOne" />
      </div>
    </PerfectScrollbar>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, type PropType, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router';

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

//common components
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

//relative components
import ListView from './components/ListView/index.vue'


const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  query: {
    type: Object,
    default: () => ({})
  },
})

const route = useRoute();
const router = useRouter();
const isOrigSizeSet = ref(false);

const isShowRightPanel = ref(false)
const mainContentWidth = ref(0)
const currentOneOnOne = ref()

function setInitialRightPanelWidth() {
  const element = document.querySelector<HTMLElement>('.left-panel');
  if (element) {
    mainContentWidth.value = element.offsetWidth / 2;
    isOrigSizeSet.value = true
  }
};

function handleClickEvent(data: any) {
  currentOneOnOne.value = data
  isShowRightPanel.value = true
  if (!isOrigSizeSet.value) {
    setInitialRightPanelWidth()
  }
  setTimeout(() => {
    router.push({ name: 'win_win_reports.one_on_one_stats.logs', params: { one_on_one_id: data.one_on_one_id }, query: route.query });
  }, 200);
}


function closeRightPanel() {
  isShowRightPanel.value = false;
  currentOneOnOne.value = null;
  setTimeout(() => {
    router.push({ name: 'win_win_reports.one_on_one_stats', query: route.query });
  }, 200);
}

watch(route, () => {

  // Hide right panel in list
  if (route.name === 'one_on_ones.list') {
    isShowRightPanel.value = false;
  }


  // Hide and set to default when re-clicking statistic navigation
  // if (route.name === 'win_win_reports.one_on_one_stats.logs') {
  //   isShowRightPanel.value = false;
  //   const element = document.querySelector<HTMLElement>('.left-panel');
  //   if (element) {
  //     mainContentWidth.value = element.offsetWidth / 1;
  //   }
  // }


}, { immediate: true })

</script>

<style lang="scss" scoped>
.left-panel {
  position: absolute;
  height: 100%;
  left: 0px;
  transition: 200ms ease all;
}

.right-panel {
  position: absolute;
  height: 100%;
  right: 0px;
  transition: 200ms ease all;
}
</style>