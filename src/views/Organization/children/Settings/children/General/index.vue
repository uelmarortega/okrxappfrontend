<template>
  <div class="p-3 mb-4">
    <div class="flex flex-col items-center justify-center">
      <div class="text-center">
        <div class="mx-auto inline-block relative">
          <ImageUploader :organization="currentOrganization" />
        </div>
        <div class="px-3 mb-4">
          <h5 class="text-xl font-semibold capitalize dark:text-white">{{ currentOrganization.name }}</h5>
        </div>
      </div>
      <div>
        <div class="space-y-5">
          <div>
            <div class="text-gray-800 dark:text-black-400 text-md font-bold">Business Information</div>
            <p class="text-base dark:text-black-400 text-gray-700">Business details can only be updated by the owner or authorized team member
            </p>
          </div>
          <div class="space-y-4">
            <div class="space-y-1">
              <label for="company_name" class="text-gray-800 dark:text-black-400 text-base font-bold">Company Name</label>
              <input type="text" :value="currentOrganization.name" :disabled="isUpdatingOrganization"
                @keydown.enter.prevent="updateOrganizationName"
                class="block w-full h-[33.2px] sm:text-[13px] text-gray-900 border border-gray-300 dark:bg-black-600 dark:border-gray-600 dark:text-white dark:focus:ring-0 rounded-md no-focus-visible focus:ring-2 focus:ring-blue-300 disabled:bg-gray-300">
            </div>
            <div class="space-y-1">
              <label for="industry" class="text-gray-800 dark:text-black-400 text-base font-bold">Industry</label>
              <div class="flex flex-wrap gap-1" v-if="industries">
                <div v-for="industry in industries" :key="industry.industry_id"
                  class="flex items-center justify-between rounded-xl text-sm bg-gray-100 dark:bg-black-600 dark:text-white text-gray-700 font-medium px-2 py-1">
                  <div class="pr-3">
                    <p>{{ industry.primary_name }}</p>
                  </div>
                  <div>
                    <button type="button" @click="handleRemoveIndustry(industry)"
                      class="flex items-center justify-between rounded-full px-1 py-0.5 bg-white border border-gray-100 dark:bg-black-600 dark:border-gray-600">
                      <Fa :icon="['fal', 'times']" class="text-red-500" />
                    </button>
                  </div>
                </div>
              </div>
              <Select id="industry" :options="industriesOption" @change="handleAddIndustry" />
            </div>
          </div>
          <div class="border-b border-b-gray-300 mb-5 dark:!border-b-gray-600"></div>
        </div>

        <div class="mt-5 space-y-4 w-[50rem]">
          <div class="space-y-1">
            <label for="mission" class="text-gray-800 dark:text-black-400 text-base font-bold">Mission</label>
            <TextEdit :text="visionMission.mission" placeholder="mission" @updated-value="handleUpdatedMission" />
          </div>
          <div class="space-y-1">
            <label for="vision" class="text-gray-800 dark:text-black-400 text-base font-bold">Vision</label>
            <TextEdit :text="visionMission.vision" placeholder="vision" @updated-value="handleUpdatedVision" />
          </div>
          <div class="space-y-1">
            <label for="mission" class="text-gray-800 dark:text-black-400 text-base font-bold">Values</label>
            <div class="space-y-2" v-if="coreValues">
              <CoreValuesList :core-values="coreValues" @select-core-value="openCoreValueModal"
                @delete-core-value="handleDeleteCoreValue" @sorted="handleSorted" />
            </div>
            <button type="button" @click="openCoreValueModal" class="flex items-center text-indigo-500 text-base dark:text-white">
              + Add Values
            </button>
          </div>

          <div class="border-b border-b-gray-300 dark:!border-b-gray-600"></div>

          <VirtualBackgroundSettings />
        </div>
      </div>
    </div>
    <CoreValuesModal ref="coreValuesModal" @updatedCoreValue="handleInputCoreValue" />
  </div>
</template>

<script setup lang="ts">
//components
import ImageUploader from './components/ImageUploader.vue'
import Select from '@/components/atomic-design/atoms/Select.vue'
import TextEdit from './components/TextEdit.vue'
import CoreValuesList from './components/CoreValues/List.vue'
import CoreValuesModal from './components/CoreValues/Modal.vue'
import VirtualBackgroundSettings from './components/VirtualBackgroundSettings.vue'

//utils
import { computed, ref, onBeforeMount, reactive } from 'vue'
import axios from 'axios'

//store
import { organizationStore } from '@/stores/organization/organization'
import { authStore } from '@/stores/auth'
import { coreValueStore } from '@/stores/core_value/core_value'

//types
import type { CoreValue } from '@/types/CoreValue/CoreValue'
import type { Industry } from '@/types/Industry/Industry'
interface IsUpdated { is_updated: boolean }
type CoreValueWithIsUpdated = CoreValue & IsUpdated

const industriesOption = ref<{ label: string, value: number }[]>([])
const isUpdatingOrganization = ref(false)
const coreValuesModal = ref<typeof CoreValuesModal | null>(null)
const currentOrganization = computed(() => {
  return organizationStore().entries.find(org => org.organization_id === authStore().currentOrganization.organization_id)
})
const visionMission = reactive({
  mission: currentOrganization.value.organization_profile?.mission,
  vision: currentOrganization.value.organization_profile?.vision,
})
const industries = computed(() => {
  return currentOrganization.value.industries
})
const coreValues = computed(() => {
  return currentOrganization.value.core_values?.slice().sort((a: { sort: number }, b: { sort: number }) => a.sort - b.sort)
})

function handleUpdatedMission(updatedMission: string) {
  visionMission.mission = updatedMission

}
function handleUpdatedVision(updatedVision: string) {
  visionMission.vision = updatedVision
}

const updateOrganizationName = (event: Event) => {
  isUpdatingOrganization.value = true

  let name = (event.target as HTMLInputElement).value

  updateOrganization({ name })
}

function handleAddIndustry(industry_id: number) {
  console.log(industry_id)
  if (industry_id == 0) { return }

  updateOrganization({
    name: currentOrganization.value.name,
    industry_ids: [
      ...currentOrganization.value.industries.map((ind: { industry_id: number }) => ind.industry_id),
      industry_id
    ]
  }, 'Industry Added')
}

function handleRemoveIndustry(industry: Industry) {
  currentOrganization.value.industries = currentOrganization.value.industries.filter((ind: { industry_id: number }) => ind.industry_id !== industry.industry_id)

  updateOrganization({
    name: currentOrganization.value.name,
    industry_ids: [
      ...currentOrganization.value.industries.map((ind: { industry_id: number }) => ind.industry_id)
    ]
  }, 'Industry Removed')
}

function updateOrganization(details: object, message = 'Organization Updated') {
  organizationStore()
    .patch(
      currentOrganization.value.organization_id,
      new Form({ ...details, eager_loads: ['industries'] })
    )
    .then(() => {
      toast.success(message, {
        position: 'top-right',
      })
    })
    .catch(() => {
      toast.error('Failed to update organization.', {
        position: 'top-right',
      })
    })
    .finally(() => {
      isUpdatingOrganization.value = false
    })
}

function openCoreValueModal(coreValue: object | undefined) {
  if (coreValue) {
    coreValuesModal.value?.selectedCoreValue({ ...coreValue, count: currentOrganization.value.core_values.length })
  }
  coreValuesModal.value?.show()
}

function handleInputCoreValue(coreValue: CoreValueWithIsUpdated) {
  if (!coreValue) { return }

  if (coreValue.is_updated) {
    currentOrganization.value.core_values = currentOrganization.value.core_values.map((core_value: CoreValue) => {
      return core_value.core_value_id === coreValue.core_value_id ? { ...core_value, title: coreValue.title, description: coreValue.description } : core_value
    })
  } else {
    currentOrganization.value.core_values.push(coreValue)
  }
}

function handleDeleteCoreValue(coreValue: CoreValue) {
  Swal.fire({
    title: 'Delete this Core Value?',
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      coreValueStore()
        .delete(coreValue.core_value_id)
        .then(() => {
          toast.success('Organization core value removed.', {
            position: 'top-right',
          })
        })

      currentOrganization.value.core_values = currentOrganization.value.core_values.filter((cv: { core_value_id: number }) => cv.core_value_id !== coreValue.core_value_id)
      Swal.close()
    }
  })
}

function handleSorted(coreValues: Array<CoreValue>) {
  coreValueStore().sort({
    sort_data: coreValues
  })
}

function fetchOrganization() {
  organizationStore()
    .find(
      authStore().currentOrganization.organization_id,
      {
        eager_loads: ['coreValues', 'organizationProfile', 'industries']
      }
    )
}

function fetchIndustries() {
  axios
    .get(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/industries`)
    .then((industries) => {
      industriesOption.value = industries.data.data.map((industry: Industry) => {
        return { label: industry.primary_name, value: industry.industry_id }
      })
      industriesOption.value.push({ label: 'Select Industry...', value: 0 })
      industriesOption.value.sort((a, b) => a.value - b.value)
    })
    .catch((error) => {
      console.log('error fetching industries', error)
    })
}

onBeforeMount(() => {
  fetchOrganization()
  fetchIndustries()
})

</script>
