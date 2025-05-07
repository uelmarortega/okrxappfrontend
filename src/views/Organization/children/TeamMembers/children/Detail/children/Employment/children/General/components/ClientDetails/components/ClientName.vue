<template>
  <label class="mb-1 text-gray-600 dark:text-black-400">Client Name</label>
  <SearchSelect
    ref="selectSearch"
    :placeholder="'Select Client'"
    :input-class="'h-11 h-[40px]'"
    :inputWidth="'w-[222px]'"
    :query="query"
    :store="organizationStore()"
    :display-text="displayText"
    :inputValue="'name'"
    @removeItem="deleteClientName"
    :for="'client_name'"
    @setSelectedItem="updateSelected"
    :initial-value="employmentProfile?.client"
    :expected-value="'organization_id'"
    :open-options="openOptions"
    :read-only-enable="!usePermission().hasPermission('Team Members.update-all')"
  />
</template>
<script setup lang="ts">
//npm
import { computed, ref, type PropType, onMounted } from 'vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

import { organizationStore } from '@/stores/organization/organization'

//related components
import SearchSelect from '../../../../../../../components/SearchSelect.vue'

//store
import { employmentProfileStore } from '@/stores/employment/employment_profiles'

//use
import usePermission from '@/composables/usePermission'

const props = defineProps({
  employmentProfile: {
    type: Object as PropType<any>,
    default: null
  }
})

const query = computed(() => {
  return { not_filtered_to_auth: true }
})

const openOptions = computed(() => {
  return props.employmentProfile.client_id !== null
})

const form = ref<Form>(
  new Form({
    client_id: ''
  })
)

const selectSearch = ref()

const displayText = ref(['name'])

function deleteClientName(value: any) {
  if (value.for === 'client_name') {
    selectSearch.value.removeSuccess()
    form.value.client_id = null
    employmentProfileStore().patch(props.employmentProfile?.employment_profile_id, form.value).then(() => {
      useToast().success('Client name has been updated successfully.',{position: 'top-right'})
    })
  }
}

function updateSelected(value: any) {
  if (value.for === 'client_name') {
    form.value.client_id = value.value
    employmentProfileStore().patch(props.employmentProfile?.employment_profile_id, form.value).then(() => {
      useToast().success('Client name has been updated successfully.',{position: 'top-right'})
    })
  }
}

onMounted(async () => {
  form.value.fill(props.employmentProfile)
})
</script>
<style lang="scss">
.my-actions {
  margin-right: 25px;
}
.order-1 {
  order: 1;
}
.order-2 {
  order: 2;
}
</style>
