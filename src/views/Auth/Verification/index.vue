<template>
    <div class=" bg-gray-50 h-full place-items-center">
      <div class="self-start text-center w-full flex justify-center grow">
        <img src="@/assets/logo/okrx-logo.svg" class="w-[300px] mt-[50px]"/>
      </div>
      <InvalidLink v-if="isInvalidLink"/>
      <RegistrationForm v-else-if="!isRegistered && user" :user="user!" @send-error-confirmation="isInvalidLink = true"/>
      <AccountRegistered v-else/>
    </div>

</template>
<script lang="ts">
export default {
  layout: 'basic',
  middleware: 'guest'
}
</script>
<script setup lang="ts">
//npm
import axios from 'axios';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

//related component
import InvalidLink from './components/InvalidLink.vue'
import RegistrationForm from './components/Registration/index.vue'
import AccountRegistered from './components/AccountRegistered.vue';


const route = useRoute()
const isInvalidLink = ref(false)
const isRegistered = ref(false)
const user = ref(null)

function fetchInvitation(){
  axios.get(import.meta.env.VITE_BACKEND_URL + '/api/invitation/'+route.params.user+'/'+route.params.organization, {
        params: {
          ...route.query
        }
      }).then(({data}) => {
        console.log(data)
        user.value = data.user
      }).catch(err => {
        isInvalidLink.value = true
      })
}


onMounted(() => {
  fetchInvitation()
})


</script>
