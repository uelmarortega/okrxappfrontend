<template>
  <div class="px-3 my-[0.6rem] flex items-center whitespace-nowrap" v-if="currentRoute == 'dashboard.view'">
    <div class="flex items-center">
      <h6 class="text-gray-700 font-semibold mb-0 mr-2">Dashboard</h6>
    </div>

    <div class="ml-auto flex items-center">
      <div class="text-gray-600 text-sm text-center" @click="setToDefault" v-tippy="'Set to default layout'"
        v-if="!isDefaultLayout">
        <Fa :icon="['fal', 'undo']" class="fa-lg cursor-pointer mr-1" />
      </div>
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
              <!-- <TaskPriorities /> -->
              <!-- <WinWin :current_member="authStore().user" class="mb-3" /> -->
              <Activities :current_member="authStore().user" class="mb-3" />
              <Scoreboards :current_member="authStore().user" class="mb-3" />
              <TaskPriorities :current_member="authStore().user" />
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

  <!-- <div class="p-3 pt-0">
    <div class="gap-4 item dashboard-widget grid grid-cols-12">
      <template v-for="(row, rowIndex) in parsedLayout.children" :key="rowIndex">
        <div v-for="(column, colIndex) in row.children" :key="colIndex"
          :class="'w-full h-full mb-3 item my-dashboard-widget col-span-' + column.properties.cols">
          <Draggable ref="draggable" class="relative grow pb-3" :list="column.children" @sorted="handleSorted"
            :group="`okrx-display`" handleButtonTop="5px" identifier-field="tag">
            <template v-slot:body="{ item }">
              <pre>{{ item }}</pre>
            </template>
    </Draggable>
          <div>
            <div
              class="flex justify-center items-center card bg-transparent cursor-pointer add-widget-panel border rounded border-dashed border-gray-400">
              <div class="flex p-3 justify-center items-center text-sm flex-wrap">
                <div class="text-truncate text-center text-gray-500">
                  Drag widgets here, or
                  <br>
                  <button class="!text-base !px-2 !py-1 !rounded mt-1 !text-gray-500" type="button" color="light">
                    <i class="fas fa-plus cursor-pointer"></i> <span class="text-[12px]">Add</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>
  </div> -->


</template>

<script setup lang="ts">
//npm dependencies
import { computed, ref, watch, onMounted, onBeforeMount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Button } from 'flowbite-vue'

// store
import { dashboardSettingStore } from '@/stores/dashboard/dashboard_setting'
import { authStore } from '@/stores/auth'

// lib
import Form from '@/lib/Form'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import LayoutOptions from './components/LayoutOptions.vue'
import WidgetOptions from './components/WidgetOptions.vue'

import TaskPriorities from '../WidgetContainer/TaskPriorities/index.vue'
import WinWin from '../WidgetContainer/WinWinAgreements/index.vue'
import Scoreboards from '../WidgetContainer/Scoreboards/index.vue'
import Activities from '../WidgetContainer/Activities/index.vue'

const route = useRoute()
const router = useRouter()

const isLoading = ref(true)
const currentRoute: any = computed(() => {
  return route.name
})

const form = ref<Form>(
  new Form({
    layout: JSON.stringify({
      "tag": "Layout",
      "children": [
        {
          "tag": "Row",
          "children": [
            {
              "tag": "Column",
              "properties": { "cols": 3 },
              "children": [
                { "tag": "WinWins", "preferences": { "expanded": true } },
                { "tag": "Attendances", "preferences": { "expanded": true } }
              ],
            },
            {
              "tag": "Column",
              "properties": { "cols": 6 },
              "children": [
                { "tag": "Scoreboards", "preferences": { "expanded": true } },
              ],
            },
            {
              "tag": "Column",
              "properties": { "cols": 3 },
              "children": [
                { "tag": "Priorities", "preferences": { "expanded": true } },
              ],
            },
          ],
          "preferences": { "expanded": true }
        }
      ]
    }),
    user_id: authStore().user?.user_id,
  })
)

const columns = computed(() => {
  const formValue = form.value
  const layout = JSON.parse(formValue.layout)

  const row = layout.children[0];
  const columns = row.children;

  return columns.map((column: any, index: any) => ({
    width: column.properties.cols,
    widgets: column.children.map((child: any) => ({
      widget_id: child.tag,
      content: `Content for ${child.tag}`
    }))
  }));
});

// const columns = computed(() => {
//   const layout = JSON.parse(form.value.layout);
//   const row = layout.children[0];
//   const columns = row.children;

//   return columns.map((column: any, index: any) => ({
//     width: column.properties.cols,
//     widgets: column.children.map((child: any) => ({
//       widget_id: child.tag,
//       content: `Content for ${child.tag}`
//     }))
//   }));
// });

const parsedLayout = computed(() => {
  return JSON.parse(form.value.layout);
});

function handleSorted(event) {

  console.log("event:::", event)

  const { moved, oldIndex, newIndex, from, to } = event;
  const sourceRowIndex = parseInt(from.parentNode.getAttribute('data-row-index'));
  const destinationRowIndex = parseInt(to.parentNode.getAttribute('data-row-index'));

  const sourceColumn = parsedLayout.value.children[sourceRowIndex].children[oldIndex];
  const destinationColumn = parsedLayout.value.children[destinationRowIndex].children[newIndex];

  // Move the widget from source column to destination column
  sourceColumn.children.splice(oldIndex, 1);
  destinationColumn.children.splice(newIndex, 0, moved);

  console.log("source::", sourceColumn)
  console.log("destination::", destinationColumn)

}

// Computed value to replicate form data structure
// const formDataCopy = computed(() => {
//   const formValue = form.value;
//   const layoutCopy = JSON.parse(JSON.stringify(formValue.layout)); // Deep copy

//   return new Form({
//     layout: JSON.stringify(layoutCopy),
//     user_id: formValue.user_id
//   });
// });


const isDefaultLayout = computed(() => {
  return true
})

function changeLayout(layout: string) {

  const formValue = form.value
  const cols = layout.split('-').map(Number);
  const widgets = JSON.parse(formValue.layout)

  formValue.layout = JSON.stringify({
    tag: "Layout",
    children: [{
      tag: "Row",
      children: cols.map((col, index) => ({
        tag: "Column",
        properties: { cols: col },
        children: widgets.children[0].children[index]?.children || [],
      })),
      preferences: { expanded: true }
    }]
  });


  dashboardSettingStore().patch(dashboardSettingStore().currentUserSetting?.dashboard_setting_id, formValue).then((data) => {
    form.value.fill(data)
  })
}

function fetch() {
  isLoading.value = true
  dashboardSettingStore().fetchUserDashboardSettings({}).then((data: any) => {
    isLoading.value = false
    //checking if user has setting, if not the save the default
    if (!data) {
      saveDefaultSetting()
    } else {
      form.value.fill(data)
    }
  })
}

async function saveDefaultSetting() {
  await dashboardSettingStore().post(form.value).then((data) => {
    form.value.fill(data)
  })
}

function setToDefault() {
  console.log("set to default")
}

onBeforeMount(() => {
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