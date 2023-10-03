<template>
  <div>
    <Dropdown dontCloseOnContentClick align="right" width="[350px]">
      <template #trigger>
        <Button class="py-[0.5rem]" color="light" @click="loadClient">
          Filter by Client<span v-if="selectedClient">: {{ selectedClient }}</span></Button
        >
      </template>

      <template #content>
        <div class="w-[350px]">
          <div class="font-regular p-3">Select Client</div>

          <!-- selected section -->
          <div class="border p-2 flex" v-if="selectedClient">
            <p>{{ selectedClient }}</p>

            <button
              type="button"
              class="absolute right-[0px] ml-auto px-3 hover:text-red-500"
              @click="unselect"
            >
              <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
            </button>
          </div>

          <InfiniteScroll
            v-if="loaded && !selectedClient"
            :query="{}"
            :store="organizationStore()"
            identifier-field="organization_id"
            class="!absolute w-full max-h-[350px] top-full translate-y-[1px]"
          >
            <template v-slot:body="item">
              <div class="cursor-pointer px-3 py-1" @click="selectClient(item)">
                {{ item.name }}
              </div>
            </template>
          </InfiniteScroll>
        </div>
      </template>
    </Dropdown>
  </div>
</template>

<script setup lang="ts">
// common components
import { ref, computed, watch } from 'vue'
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import { Button } from 'flowbite-vue'
import InfiniteScroll from '@/components/atomic-design/molecules/InfiniteScroll.vue'

// stores
import { organizationStore } from '@/stores/organization/organization'

const emits = defineEmits(['clientSelected'])
const loaded = ref(false)
const selectedClient = ref(null)

function selectClient(client: any) {
  emits('clientSelected', client)
  selectedClient.value = client.name
}

function loadClient() {
  loaded.value = true
}

function unselect() {
  selectedClient.value = null
}
</script>

<style lang="scss" scoped>
.item:hover {
  background: #f3f3f3;
}
</style>
