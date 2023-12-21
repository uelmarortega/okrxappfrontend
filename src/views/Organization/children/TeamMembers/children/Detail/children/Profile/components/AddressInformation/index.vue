<template>
  <div class="mt-8" v-if="profile?.profile_id">
    <div class="mb-6 pb-4 border-b-[1px] text-sm">
      <CurrentAddress
        :currentAddress="profile?.current_address"
        :profile_id="profile.profile_id"
        :user_id="profile.user_id"
        ref="currentAddress"
        v-if="profile?.current_address"
      />
      <div class="flex">
        <Checkbox
          class="mb-3"
          v-model="form.use_both_address"
          @click="updateProfile"
          value="true"
        ></Checkbox>
        <p class="text-gray-600">Also use as my permanent address</p>
      </div>
    </div>
    <PermanentAddress
      :permanentAddress="profile?.permanent_address"
      :profile_id="profile.profile_id"
      :user_id="profile.user_id"
      v-if="!form.use_both_address && profile?.permanent_address"
    />
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//type
import type { Profile } from '@/types/Profile/Profile'

//common components
import Checkbox from '@/components/atomic-design/atoms/Checkbox.vue'

//store
import { profileStore } from '@/stores/profile'

//related components
import PermanentAddress from './components/PermanentAddress/index.vue'
import CurrentAddress from './components/PresentAddress/index.vue'

const props = defineProps({
  profile: {
    type: Object as PropType<Profile>,
    required: true
  }
})

const form = ref<Form>(
  new Form({
    use_both_address: false
  })
)

const currentAddress = ref()

function updateProfile() {
  form.value.use_both_address = !form.value.use_both_address
  if (form.value.use_both_address) {
    currentAddress.value.copyCurrentAddress()
  }
  profileStore().patch(props.profile.profile_id, form.value).then(() => {
    if(form.value.use_both_address){
      useToast().success('Copied present address sucessfully.',{position: 'top-right'})
    }else{
      useToast().success('Uncopied present address sucessfully.',{position: 'top-right'})
    }
    
  })
}

onMounted(async () => {
  form.value.use_both_address = Boolean(props.profile.use_both_address)
})
</script>
