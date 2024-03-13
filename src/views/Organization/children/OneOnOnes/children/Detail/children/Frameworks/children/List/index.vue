<template>
  <div class="p-4">
    <div class="text-lg font-semibold mb-5">Frameworks</div>

    <div class="relative grow">

      <div>
        <div class="text-gray-500 mb-3">
          Be guided in your session by using available frameworks.
        </div>

        <div>
          <PerfectScrollbar class="panel">
            <div>
              <Table :query="query" ref="table" :ajaxUrl="'frameworks'" identifierField="framework_id" @initialLoaded="handleWhenLoaded">
                <template v-slot:header>
                  <tr class="bg-gray-50 text-center th:border-r">
                    <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base" style="width: 500px">
                      Title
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
                    <router-link class="flex" :to="{ name: 'one_on_one.frameworks.detail', params: { framework_id: row.framework_id } }">
                      <FrameworkPreview :framework="row" class="mr-2" />
                      <Title :framework="row" />
                    </router-link>
                  </td>
                  <td class="border-r border-b text-base text-center py-2 px-4">
                    {{ row.type }}
                  </td>
                  <td class="border-r border-b text-base text-center py-2 px-4">
                    <Visibility :framework="row" />
                  </td>
                  <td class=" border-b text-base py-2 px-4 text-center">
                    Actions
                  </td>
                </template>
              </Table>
            </div>
          </PerfectScrollbar>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

//common components
import Table from '@/components/atomic-design/molecules/Table.vue'

// relative components
import FrameworkPreview from './components/FrameworkPreview.vue'
import Title from './components/Title.vue'
import Visibility from './components/Visibility.vue'
import { frameworkStore } from '@/stores/framework/framework'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
})

// computed
const query = computed(() => ({
  eager_loads: ['files'],
  one_on_one_ids: [props.oneOnOne.one_on_one_id],
  include_public: true
}))

// methods
function handleWhenLoaded(data: any) {
  frameworkStore().merge(data.data)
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