<template>
  <div class="w-full p-5">
    <h5 class="mb-[1px] text-[16px] font-semibold">Personal Preferences</h5>
    <p class="mb-10">
      This configuration overrides the
      <span class="text-primary">Global Settings</span>, and only affects your account.
    </p>
    <div class="w-full flex flex-col grow-1 mx-auto mt-4 container px-[12%]">
      <div class="w-full flex mb-9 ]">
        <div class="w-1/2" v-if="current_member?.email">
          <!-- EMAIL/USERNAME -->
          <p class="sub-content-label font-semibold text-[15px] mb-3">Username</p>

          <label class="text-gray-600">Current email address</label>
          <FormInput
            :form="form"
            :field="'email'"
            :hideHover="true"
            :addClass="'h-8 text-[13px]'"
            :no-border="true"
            class="mt-1"
            :size="'sm'"
            :disableBorder="true"
            :placeholder="'--'"
            :noPadding="true"
            readonly
          />
        </div>
      </div>

      <!-- UPDATE PASSWORD -->
      <PasswordChange :profile="current_member?.profile" />

      <!-- DEACTIVATE ACCOUNT -->
      <DeactivateAccount class="mt-5" :current_member="current_member" />
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, onMounted } from 'vue'

//components
import FormInput from '../../components/FormInput.vue'
import PasswordChange from './children/PasswordChange.vue'
import DeactivateAccount from './children/DeactivateAccount.vue'

const props = defineProps({
  current_member: {
    type: Object,
    default: null
  }
})

const form = ref<Form>(
  new Form({
    email: ''
  })
)

onMounted(async () => {
  form.value.fill(props.current_member)
})
</script>
