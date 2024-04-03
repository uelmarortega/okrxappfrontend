<template>
  <div>
    <div @click="test">
      test
    </div>
    <div class="px-6 pt-6 flex items-center">
      <div class="mr-3">
        <div class="text-lg font-semibold">
          Frameworks
        </div>

        <div class="text-gray-400 text-sm">
          Framework are essential supporting structure that you can use during your coaching in 1-on-1 sessions
        </div>
      </div>
      <div class="ml-auto">
        <Button @click="create">
          <Fa :icon="['fal', 'plus']" class="mr-2" />
          Add
        </Button>
      </div>
    </div>

    <div class="px-6 py-3">
      <Input v-model="search"
        class="ml-auto text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300"
        placeholder="Search Framework" :debounce="500" style="width: 280px" />
    </div>

    <div class="relative grow">

      <Table :query="query" ref="table" :ajaxUrl="'frameworks'" identifierField="framework_id"
        @loaded="handleWhenLoaded">
        <template v-slot:header>
          <tr class="bg-gray-50 text-center th:border-r">
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base" style="width: 500px">
              Title
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Date Added
            </th>
            <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Type
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Visibility
            </th>
            <th style="width: 170px" class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">
              Actions
            </th>
          </tr>
        </template>
        <template v-slot:body="row">
          <td class="border-r border-b text-base py-2 px-4">
            <router-link class="flex"
              :to="{ name: 'settings.frameworks.detail', params: { framework_id: row.framework_id } }">
              <FrameworkPreview :framework="row" class="mr-2" />
              <Title class="flex-1" :framework="row" />
            </router-link>
          </td>
          <td class="border-r border-b text-base text-center py-2 px-4">
            {{ useDateFormatter().formatDate(row.created_at) }}
          </td>
          <td class="border-r border-b text-base text-center py-2 px-4">
            {{ row.type }}
          </td>
          <td class="border-r border-b text-base text-center py-2 px-4">
            <Visibility :framework="row" />
          </td>
          <td class=" border-b text-base py-2 px-4 text-center">
            <Actions @deleted="reload" :framework="row" />
          </td>
        </template>
      </Table>
    </div>

    <Create ref="createModal" @created="reload" />
  </div>
</template>
<script setup lang="ts">
//npm dependencies
import { computed, ref } from 'vue'
import { Button } from 'flowbite-vue'
import axios from 'axios'

// stores
import { frameworkStore } from '@/stores/framework/framework'

//common components
import Table from '@/components/atomic-design/molecules/Table.vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import Create from '@/components/atomic-design/molecules/Framework/Create/index.vue'

// relative components
import FrameworkPreview from './components/FrameworkPreview.vue'
import Title from './components/Title.vue'
import Visibility from './components/Visibility.vue'
import Actions from './components/Actions.vue'
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// refs
const search = ref()
const createModal = ref<InstanceType<typeof Create>>()
const table = ref<InstanceType<typeof Table>>()

// computed
const query = computed(() => ({
  eager_loads: ['files'],
  include_public: true,
  search: search.value
}))

// methods
function create() {
  createModal.value?.show()
}
function handleWhenLoaded(data: any) {
  frameworkStore().merge(data.data)
}
function reload() {
  table.value?.fetch()
}
async function test() {
  const response = await axios.post(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/open-ai/chat-gpt-completion`, {
    prompt: 'What is the meaning of life?',
  }, {
    responseType: 'stream',
    onDownloadProgress: progressEvent => {
      const xhr = progressEvent.event.target
      const { responseText } = xhr
      console.log("=====responseText======")
      console.log(responseText)
    }
  })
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