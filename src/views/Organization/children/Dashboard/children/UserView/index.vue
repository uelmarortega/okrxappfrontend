<template>
  <div class="px-3 my-[0.6rem] flex items-center whitespace-nowrap" v-if="currentRoute == 'dashboard.view'">
    <div class="flex items-center">
      <h6 class="text-gray-700 font-semibold mb-0 mr-2">Dashboard</h6>
    </div>

    <div class="ml-auto flex items-center">
      <div class="mr-1">
        <LayoutOptions @layout="changeLayout" />
      </div>
      <div>
        <WidgetOptions />
      </div>
    </div>
  </div>

  <div class="p-3 pt-0">
    <div class="gap-4 item dashboard-widget grid grid-cols-12">
      <template v-for="(column, colIndex) in columns" :key="colIndex">

        <div class="w-full h-full mb-3 item my-dashboard-widget" :class="`col-span-${column.width}`">
          <Draggable ref="draggable" class="relative grow pb-3" :list="column.widgets" @sorted="handleSorted"
            :group="`okrx-display`" handleButtonTop="5px" identifier-field="widget_id">
            <template v-slot:body="{ item }">
              <!-- <testComponent class="mb-3" :title="item.title" :content="item.content" /> -->
              <!-- <WinWinAgreements /> -->
              <TaskPriorities />
            </template>
          </Draggable>

          <div>
            <div
              class="flex justify-center items-center card bg-transparent cursor-pointer add-widget-panel border rounded border-dashed border-gray-400">
              <div class="flex p-3 justify-center items-center text-sm flex-wrap">
                <div class="text-truncate text-center text-gray-500">
                  Drag widgets here, or
                  <br>
                  <Button class="!text-base !px-2 !py-1 !rounded mt-1 !text-gray-500" type="button" color="light">
                    <Fa :icon="['fa', 'plus']" class="fa-xs cursor-pointer" /> <span class=" text-[12px]">Add</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { computed, ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Button } from 'flowbite-vue'

// store
import { dashboardSettingStore } from '@/stores/dashboard/dashboard_setting'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import LayoutOptions from './components/LayoutOptions.vue'
import WidgetOptions from './components/WidgetOptions.vue'

import testComponent from '../WidgetContainer/test.vue'
import WinWinAgreements from '../WidgetContainer/WinWinAgreements/index.vue'
import TaskPriorities from '../WidgetContainer/TaskPriorities/index.vue'


const route = useRoute()
const router = useRouter()

const isLoading = ref(true)
const defaultLayout = ref('3-3-3-3')
const currentRoute: any = computed(() => {
  return route.name
})

const columns = computed(() => {
  const widths = defaultLayout.value.split("-").map(Number)
  return widths.map((width, index) => ({
    title: `Column ${index + 1}`,
    width,
    widgets: [
      { widget_id: 1, title: 'Widget 1', content: 'Content for Widget 1' },
      { widget_id: 2, title: 'Widget 2', content: 'Content for Widget 2' },
      { widget_id: 3, title: 'Widget 3', content: 'Content for Widget 3' }
    ],
  }))
})


function changeLayout(layout: string) {
  defaultLayout.value = layout
}

function handleSorted() {

}

function fetch() {
  isLoading.value = true
  dashboardSettingStore().get({}).then(() => {
    isLoading.value = false
  })
}

onMounted(() => {
  fetch()
})
</script>

<style lang="scss" scoped>
.dashboard-widget {
  .my-dashboard-widget {
    .card {
      position: relative;
      display: flex;
      min-width: 0;
      word-wrap: break-word;
    }

    &:hover {
      .add-widget-panel {
        border: 1px solid #1560F6 !important;

        div {
          color: #1560F6;
        }

        button {
          color: #fff !important;
          background-color: #1560F6;
        }
      }
    }
  }

  .col-span-6 {
    grid-column: span 6 / span 6;
  }

  .col-span-9 {
    grid-column: span 9 / span 9;
  }

  .col-span-12 {
    grid-column: span 12 / span 12;
  }
}
</style>