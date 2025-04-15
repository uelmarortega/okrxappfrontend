<template>
  <div class="px-3 my-[0.55rem] flex items-center whitespace-nowrap" v-if="currentRoute == 'dashboard.view'">
    <div class="flex items-center z-10">
      <h6 class="text-gray-700 font-semibold mb-0 mr-2 dark:text-white">Dashboard</h6>
    </div>
    <div class="ml-auto flex items-center">
      <Button class="rounded-md py-[0.4rem] mr-1 dark:!bg-black-600" color="light" size="xs" v-if="!isDefaultLayout"
        @click="setToDefault">
        <span class="cursor-pointer text-[12px]">
          <Fa :icon="['fal', 'undo']" class="fa-lg cursor-pointer" />
        </span></Button>
      <div class="mr-1">
        <LayoutOptions @layout="changeLayout" :savingLayout="savingLayout" />
      </div>
      <WidgetOptions @widgets="changeWidgets" :savingWidgets="savingWidgets" :form="formWidgets" />
    </div>
  </div>

  <div class="spinner-overlay !z-20" v-if="savingLayout || savingWidgets">
    <Spinner color="purple" size="10" />
    <div>
      <h2 class="text-lg font-medium ml-2 dark:text-white">Saving...</h2>
    </div>
  </div>

  <div class="p-3 pt-0">
    <div class="gap-4 item dashboard-widget grid grid-cols-12">
      <template v-for="(row, rowIndex) in parsedLayout.children" :key="rowIndex">
        <div v-for="(column, colIndex) in row.children" :key="colIndex"
          :class="'w-full h-full item my-dashboard-widget col-span-' + column.properties.cols">

          <div class="p-3" v-if="isLoading">
            <LoaderPlaceholder />
          </div>
          <Draggable ref="draggable" class="relative grow" :list="column.children"
            @sorted="$event => handleSorted($event, colIndex)" :group="`okrx-display`" handleButtonTop="5px"
            identifier-field="widget_id" itemsNoMarginBottom v-else>
            <template v-slot:body="{ item }">
              <div v-show="formWidgets.winWins">
                <WinWin :current_member="authStore().user" class="pb-4" v-if="item.tag === 'WinWins'" />
              </div>
              <div v-show="formWidgets.attendances">
                <Attendances :current_member="authStore().user" class="pb-4" v-if="item.tag === 'Attendances'" />
              </div>
              <div v-show="formWidgets.scoreboards">
                <Scoreboards :current_member="authStore().user" class="pb-4" v-if="item.tag === 'Scoreboards'" />
              </div>
              <div v-show="formWidgets.activities">
                <Activities :current_member="authStore().user" class="pb-4" v-if="item.tag === 'Activities'" />
              </div>
              <div v-show="formWidgets.priorities">
                <TaskPriorities :current_member="authStore().user" class="pb-4" v-if="item.tag === 'Priorities'" />
              </div>
            </template>
          </Draggable>
          <div
            class="flex justify-center items-center card bg-transparent cursor-pointer add-widget-panel border rounded border-dashed border-gray-400">
            <div class="flex p-3 justify-center items-center text-sm flex-wrap">
              <div class="text-truncate text-center text-gray-500">
                Drag widgets here, or
                <br>
                <WidgetOptions @widgets="changeWidgets"
                  @add-widget="(widgetTags, widgetKeys) => addWidgets(colIndex, widgetTags, widgetKeys)"
                  :savingWidgets="savingWidgets" :form="formWidgets" isAddOption :colIndex="colIndex" />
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
import { computed, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Spinner, Button } from 'flowbite-vue'
import Cookies from 'js-cookie'
import Swal from 'sweetalert2'

// store
import { dashboardSettingStore } from '@/stores/dashboard/dashboard_setting'
import { authStore } from '@/stores/auth'

// lib
import Form from '@/lib/Form'

// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

// relative components
import LayoutOptions from './components/LayoutOptions.vue'
import WidgetOptions from './components/WidgetOptions.vue'

import TaskPriorities from './components/WidgetContainer/TaskPriorities/index.vue'
import WinWin from './components/WidgetContainer/WinWinAgreements/index.vue'
import Scoreboards from './components/WidgetContainer/Scoreboards/index.vue'
import Activities from './components/WidgetContainer/Activities/index.vue'
import Attendances from './components/WidgetContainer/Attendances/index.vue'

const route = useRoute()
const isLoading = ref(true)
const currentRoute: any = computed(() => {
  return route.name
})
const savingLayout = ref(false)
const savingWidgets = ref(false)
const isDeletingLayout = ref(false)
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
                { "tag": "Attendances", "preferences": { "expanded": true } },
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
                { "tag": "Activities", "preferences": { "expanded": true } },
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

const originalLayoutAndWidget = ref({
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
              { "tag": "Attendances", "preferences": { "expanded": true } },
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
              { "tag": "Activities", "preferences": { "expanded": true } },
              { "tag": "Priorities", "preferences": { "expanded": true } },
            ],
          },
        ],
        "preferences": { "expanded": true }
      }
    ]
  }),
})

const formWidgets = ref<Form>(
  new Form({
    winWins: true,
    attendances: true,
    scoreboards: true,
    activities: true,
    priorities: true,
  }
  ))

const parsedLayout = computed(() => {
  return JSON.parse(form.value.layout);
});

const isDefaultLayout = computed(() => JSON.stringify(originalLayoutAndWidget.value.layout) == JSON.stringify(form.value.layout))

function handleSorted(event: any, colIndex: number) {

  parsedLayout.value.children[0].children[colIndex].children = event;

  form.value.layout = JSON.stringify(parsedLayout.value);

  const currentLayout = dashboardSettingStore().currentUserLayout
  const cols = currentLayout.split('-').map(Number);

  setTimeout(() => {
    // perform layout if cols not 2 else force layout to update
    if (cols.length !== 2) {
      changeLayout(dashboardSettingStore().currentUserLayout)
    } else {
      savingLayout.value = true
      // @ts-ignore
      dashboardSettingStore().patch(dashboardSettingStore().currentUserSetting?.dashboard_setting_id, form.value).then((data) => {
        form.value.fill(data)
        setTimeout(() => {
          savingLayout.value = false
        }, 1000);
      })

      // saved cols layout
      dashboardSettingStore().currentUserLayout = currentLayout
    }
  }, 500)
}

function changeLayout(layout: string) {

  const formValue = form.value
  const cols = layout.split('-').map(Number);
  const originalWidgets = JSON.parse(formValue.layout).children[0].children;

  let newLayout;

  if (cols.length === 1) {
    // Move all widgets to the first column
    const allWidgets = originalWidgets.flatMap((column: any) => column.children);
    newLayout = {
      tag: "Layout",
      children: [{
        tag: "Row",
        children: [{
          tag: "Column",
          properties: { cols: cols[0] },
          children: allWidgets,
        }],
        preferences: { expanded: true },
      }],
    };
  } else if (cols.length === 2) {
    const firstColWidgets = originalWidgets[0]?.children || [];
    const secondColWidgets = originalWidgets[1]?.children || [];
    const thirdColWidgets = originalWidgets[2]?.children || [];
    const fourthColWidgets = originalWidgets[3]?.children || [];

    newLayout = {
      tag: "Layout",
      children: [{
        tag: "Row",
        children: [{
          tag: "Column",
          properties: { cols: cols[0] },
          children: [...firstColWidgets, ...secondColWidgets],
        }, {
          tag: "Column",
          properties: { cols: cols[1] },
          children: [...thirdColWidgets, ...fourthColWidgets],
        }],
        preferences: { expanded: true },
      }],
    };
  } else {
    // Preserve the original widget distribution and handle extra widgets
    const columns = cols.map((col, index) => ({
      tag: "Column",
      properties: { cols: col },
      children: originalWidgets[index]?.children || [],
    }));

    // Handle any extra widgets by adding them to the last column
    const extraWidgets = originalWidgets.slice(cols.length).flatMap((column: any) => column.children);
    if (columns.length > 0) {
      columns[columns.length - 1].children.push(...extraWidgets);
    }

    newLayout = {
      tag: "Layout",
      children: [{
        tag: "Row",
        children: columns,
        preferences: { expanded: true },
      }],
    };
  }


  formValue.layout = JSON.stringify(newLayout);

  savingLayout.value = true
  // @ts-ignore
  dashboardSettingStore().patch(dashboardSettingStore().currentUserSetting?.dashboard_setting_id, formValue).then((data) => {
    form.value.fill(data)
    setTimeout(() => {
      savingLayout.value = false
    }, 1000);
  })

  // saved cols layout
  dashboardSettingStore().currentUserLayout = layout

  // saved entire layout
  // @ts-ignore
  dashboardSettingStore().currentUserSetting.layout = formValue.layout
}

function changeWidgets() {
  // saved widget in store
  savingWidgets.value = true;
  setTimeout(() => {

    const { winWins = false, attendances = false, scoreboards = false, activities = false, priorities = false } = formWidgets.value;
    const widgetData = { winWins, attendances, scoreboards, activities, priorities };

    // Save the merged data in the cookie
    Cookies.set('available_widgets', JSON.stringify(widgetData));
    dashboardSettingStore().currentUserWidget = widgetData

    savingWidgets.value = false;
  }, 1000);
}

function addWidgets(colIndex: number, widgetTags: string[], widgetKeys: string[]) {
  widgetTags.forEach((widgetTag, index) => {
    const widgetKey = widgetKeys[index];
    const newWidget = {
      tag: widgetTag,
      preferences: { expanded: true },
    };

    // Iterate over each column to find and remove the selected widget from its current column
    for (const row of parsedLayout.value.children) {
      for (const column of row.children) {
        const widgetIndex = column.children.findIndex((widget: any) => widget.tag === widgetTag);
        if (widgetIndex !== -1) {
          column.children.splice(widgetIndex, 1);
          break;
        }
      }
    }

    // Add the new widget to the specified column
    parsedLayout.value.children[0].children[colIndex].children.push(newWidget);
    formWidgets.value[widgetKey] = true;
  });


  form.value.layout = JSON.stringify(parsedLayout.value);
  formWidgets.value = { ...formWidgets.value };

  changeWidgets()

  // Trigger any additional updates if necessary
  changeLayout(dashboardSettingStore().currentUserLayout);
}

async function fetch() {
  isLoading.value = true
  await dashboardSettingStore().fetchUserDashboardSettings({ user_id: authStore().user?.user_id, not_paginated: true }).then((data: any) => {
    isLoading.value = false
    //checking if user has setting, if not then save the default
    if (!data[0]) {
      saveDefaultSetting()
    } else {
      form.value.fill(data[0])
    }

    // get widgets from cookies and assign to formWidgets
    const savedWidgets = Cookies.get('available_widgets')
    if (savedWidgets) {
      formWidgets.value = JSON.parse(savedWidgets)
      dashboardSettingStore().currentUserWidget = JSON.parse(savedWidgets)
    }
  })
}

async function saveDefaultSetting() {
  await dashboardSettingStore().post(form.value).then((data: any) => {
    form.value.fill(data)

    const colsString = ref<string>('');
    const extractCols = (node: any): number[] => node.children?.flatMap(extractCols).concat(node.properties?.cols ?? []) || [];

    const layout = JSON.parse(data.layout);

    colsString.value = extractCols(layout).join('-');

    dashboardSettingStore().currentUserSetting = data
    dashboardSettingStore().currentUserLayout = colsString.value
  })
}

function restoreDefault() {
  form.value.layout = originalLayoutAndWidget.value.layout

  // Set all formWidgets values to true
  Object.keys(formWidgets.value).forEach(key => {
    formWidgets.value[key] = true;
  });

  // Save the merged data in the cookie
  Cookies.remove('available_widgets');
  changeLayout('3-6-3')
}

function setToDefault() {
  Swal.fire({
    title: `Are you sure?`,
    text: 'You are about to reset your dashboard layout to default. Your customizations will be lost.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      restoreDefault()
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.close()
      isDeletingLayout.value = true
      setTimeout(() => {
        isDeletingLayout.value = false
        toast.success('Your dashboard layout and widgets has been successfully reset to default.', {
          position: 'top-right',
        })
      }, 1000)
    }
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
      .dark & .add-widget-panel {
        border: 1px solid #fff !important;

        div {
          color: #fff !important;
        }
      }

      .add-widget-panel {
        border: 1px solid #4D11F6 !important;

        div {
          color: #4D11F6;
        }

        button {
          color: #fff !important;
          background-color: #4D11F6;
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

.spinner-overlay {
  position: fixed;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.878);
  z-index: 10;
}

.dark .spinner-overlay {
  background-color: #374151 !important;
  opacity: 0.9 !important;
}
</style>