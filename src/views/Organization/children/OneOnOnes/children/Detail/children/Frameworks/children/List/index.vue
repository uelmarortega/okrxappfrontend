<template>
  <div class="p-4">
    <div class="flex">
      <div>
        <div class="text-lg font-semibold dark:text-white">Frameworks</div>
        <div class="text-gray-500 mb-3 dark:text-black-400">
          Be guided in your session by using available frameworks.
        </div>
      </div>
      <div class="ml-auto">
        <Button @click="create">
          <Fa :icon="['fal', 'plus']" class="mr-2" />
          Add
        </Button>
      </div>
    </div>

    <div class="mb-3">
      <Input v-model="search"
        class="ml-auto text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300"
        placeholder="Search Framework" :debounce="500" style="width: 280px" />
    </div>

    <div class="relative">
      <Table :query="query" ref="table" :ajaxUrl="'frameworks'" identifierField="framework_id"
        @loaded="handleWhenLoaded">
        <template v-slot:header>
          <tr class="bg-gray-50 text-center th:border-r dark:bg-black-700 dark:text-black-400">
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700" style="width: 500px">
              Title
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">
              Type
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base dark:bg-black-700 dark:text-black-400 dark:border-r-gray-700">
              Visibility
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center font-bold text-base dark:bg-black-700 dark:text-black-400">
              Actions
            </th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="border-r border-b text-base py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <router-link @click="expand(row)" class="flex"
              :to="{ name: 'one_on_one.frameworks.detail', params: { framework_id: row.framework_id } }">
              <FrameworkPreview :framework="row" class="mr-2" />
              <Title class="flex-1" :framework="row" />
            </router-link>
          </td>
          <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            {{ row.type }}
          </td>
          <td class="border-r border-b text-base text-center py-2 px-4 dark:border-b-gray-700 dark:border-r-gray-700">
            <Visibility :framework="row" />
          </td>
          <td class=" border-b text-base py-2 px-4 text-center dark:border-b-gray-700 dark:border-r-gray-700">
            <Actions :framework="row" :oneOnOne="oneOnOne" @deleted="reload" />
          </td>
        </template>
      </Table>
    </div>
    <Create ref="createModal" :oneOnOne="oneOnOne" @created="reload" />
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { computed, ref, type PropType } from 'vue'
import { Button } from 'flowbite-vue'

// stores
import { frameworkStore } from '@/stores/framework/framework'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

//common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Create from '@/components/atomic-design/molecules/Framework/Create/index.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'

// relative components
import FrameworkPreview from './components/FrameworkPreview.vue'
import Title from './components/Title.vue'
import Visibility from './components/Visibility.vue'
import Actions from './components/Actions.vue'
import { sessionStore } from '@/stores/session/session'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
})

// refs
const createModal = ref<InstanceType<typeof Create>>()
const table = ref<InstanceType<typeof Table>>()
const search = ref()

// computed
const query = computed(() => ({
  eager_loads: ['files'],
  one_on_one_ids: [props.oneOnOne.one_on_one_id],
  include_public: true,
  search: search.value,
}))

// methods
function handleWhenLoaded(data: any) {
  frameworkStore().merge(data.data)
}
function create() {
  createModal.value?.show()
}
function expand(framework: any) {
  sessionStore().setMeta({
    framework_id: framework.framework_id
  })
}
function reload() {
  table.value?.fetch()
}
</script>

<style lang="scss" scoped>
.panel {
  position: absolute;
  width: 100%;
  left: 0px;
  transition: 200ms ease all;
}
</style>