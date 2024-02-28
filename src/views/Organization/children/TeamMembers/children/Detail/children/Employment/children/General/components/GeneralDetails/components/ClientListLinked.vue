<template>
  <label class="flex mb-1 text-gray-600">Client List Linked
    <div class="items-center relative ml-2" v-if="form.busy">
        <spinner />
      </div>
  </label>
  <SearchSelect
    ref="selectSearch"
    :placeholder="'Select to add to the Client'"
    :input-class="'h-[40px]'"
    :inputWidth="'w-[222px]'"
    :query="query"
    :store="organizationStore()"
    :display-text="displayText"
    :inputValue="'name'"
    @removeItem="deleteClient"
    :for="'client_list'"
    @setSelectedItem="updateSelected"
    :expected-value="'organization_id'"
    :initial-value="''"
    :hidden-entries="current_member?.organizations"
    :disabled="enableDisabled"
  />
  <div class="w-[220px] mt-5 h-[150px]">
    <Textarea
      v-model="listOfClients"
      :placeholder="'--'"
      class="p-1 custom-style bg-white disabled:bg-[#E8E9EE]"
      :disabled="true"
    />
  </div>
</template>
<script setup lang="ts">
//npm
import { computed, ref, type PropType, onMounted } from 'vue'
import Swal from 'sweetalert2'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';
import { Spinner } from 'flowbite-vue'

import { organizationStore } from '@/stores/organization/organization'

//related components
import SearchSelect from '../../../../../../../components/SearchSelect.vue'

// atoms
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'

//store
import { employmentProfileStore } from '@/stores/employment/employment_profiles'

//use
import usePermission from '@/composables/usePermission'

const props = defineProps({
  current_member: {
    type: Object as PropType<any>,
    default: null
  }
})

const query = computed(() => {
  return { not_filtered_to_auth: true }
})

const selectSearch = ref()

const displayText = ref(['name'])

const listOfClients = computed(() => {
  let lists = ''
  Object.keys(props.current_member?.organizations).map((key: any) => {
    if (props.current_member?.organizations[key].pivot.status == 'active') {
      lists +=
        parseInt(key) === props.current_member?.organizations.length - 1
          ? '\n' + props.current_member?.organizations[key].name
          : props.current_member?.organizations[key].name
    } else {
      lists += ''
    }
  })
  return lists
})

const enableDisabled = computed(() => {
  return props.current_member?.current_organization_user?.status === 'deactivated'
    ? true
    : props.current_member.organizations.length > 1
    ? true
    : usePermission().hasPermission('Team Members.update-all')
    ? false
    : true
})

console.log(enableDisabled.value)

const form = ref<Form>(
  new Form({
    organization_id: '',
    email: '',
    eager_loads:null
  })
)

function deleteClient(value: any) {
  if (value.for === 'client_list') {
    Swal.fire({
      title: `Remove ${props.current_member.profile.full_name} account to the client.`,
      text: 'Are you sure?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#df4740',
      cancelButtonColor: '#e8e8e8',
      confirmButtonText: 'Confirm',
      cancelButtonText: "<p style='color:#555; font-weight: bold'> Cancel </p>",
      customClass: {
        actions: 'my-actions',
        cancelButton: 'order-1 right-gap',
        confirmButton: 'order-2'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        selectSearch.value.removeSuccess()
      }
    })
  }
}

function updateSelected(value: any) {
  let client_name = organizationStore().entries.find((i) => i.organization_id === value.value).name
  if (value.for === 'client_list') {
    Swal.fire({
      title: `Add ${props.current_member.profile.full_name} account to ${client_name} client.`,
      text: 'Are you sure about this?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#df4740',
      cancelButtonColor: '#e8e8e8',
      confirmButtonText: 'Confirm',
      cancelButtonText: "<p style='color:#555; font-weight: bold'> Cancel </p>",
      customClass: {
        actions: 'my-actions',
        cancelButton: 'order-1 right-gap',
        confirmButton: 'order-2'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        selectSearch.value.removeSuccess()
        if (value.for === 'client_list') {
          form.value.organization_id = value.value
          employmentProfileStore().addOrganizationToUser(props.current_member?.user_id, form.value).then(() => {
            useToast().success('Add to client successfully!',{position: 'top-right'})
          })
        }
      }
    })
  }
}

onMounted(async () => {
  form.value.fill(props.current_member)
  form.value.eager_loads = ['organizations']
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
