<template>
  <div>
    <div class="bg-white border rounded shadow-sm">
      <div class="border-b flex py-2 px-3">
        <div>
          <div>
            Company Values Rating
          </div>
          <div class="text-gray-400">
            16 Jan 2024, 06:58 AM
          </div>
        </div>
        <div class="ml-auto">
          <div>
            Uelmar Ortega
          </div>
          <div class="text-gray-400">
            Senior Fullstack Developer
          </div>
        </div>
      </div>

      <div>
        <table class="table-auto w-full bg-white">
          <thead class="border-b bg-[#F9FAFC]">
            <tr class="bg-gray-50 text-center th:border-r">
              <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base">Values</th>
              <th class="px-4 py-2 text-gray-700 text-center border-r font-bold text-base" colspan="10">
                <div class="flex">
                  <div class="text-danger">
                    Does not meet expectations
                  </div>
                  <div class="ml-auto text-success">
                    Exceeds expectations
                  </div>
                </div>
              </th>
            </tr>
          </thead>
          <tbody v-if="user">
            <Value ref="Value" @updated="handleUpdated" v-for="core_value in coreValues" :key="core_value.core_value_id"
              :user="user" :coreValue="core_value" :disabled="userResponses.length > 0 && !editResponse"
              :userResponses="userResponses" :validate="validate" />
          </tbody>
        </table>
      </div>

      <div class="flex p-3">
        <div class="ml-auto">
          <Button>
            Submit
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// relative components
import { computed, onMounted, ref } from 'vue';

// store
import { authStore } from '@/stores/auth';
import { coreValueStore } from '@/stores/organization/core_values';

// common components
import Button from '@/components/atomic-design/atoms/Button.vue';

// relative components
import Value from './components/Value.vue'

// refs
const editResponse = ref(false)
const validate = ref(false)

// computed
const user = computed(() => authStore().user)
const userResponses = computed(() => [])
const coreValues = computed(() => coreValueStore().entries.sort((a,b) => a.sort - b.sort))

// functions
function handleUpdated() {}

onMounted(() => {
  coreValueStore().get({
    use_fetch_history: true
  })
})
</script>