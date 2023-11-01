<template>
    <Tooltip :triggerElId="1">
       Resend Invite
    </Tooltip>

    <div id="1" class="flex  items-end relative ml-4 cursor-pointer" v-if="isStatusPending" @click="resendInvite">
        <div class="rounded-full border  py-1" >
            <Fa :icon="['fa', 'check']" class="text-green-700 px-2" v-if="inviteSent && !form.busy"/>
             <Fa :icon="['fa', 'paper-plane']" class="text-indigo-700 px-2" v-else-if="!form.busy"/>
             <div class=" px-1" v-else>
                <spinner />
             </div>
          
            </div>
    </div>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType, ref, onMounted } from 'vue';
import { Spinner } from 'flowbite-vue';

// types
import { type User } from '@/types/User/User';
//store
import { userStore } from '@/stores/user';

//atomic component
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'


const props = defineProps({
  user:{
    type: Object as PropType<User>,
  }
})

const inviteSent = ref(false)

const form = ref<Form>(new Form({
  email: '',
  new_user: null
}))


const isStatusPending = computed(() => {
    return props.user?.current_organization_user?.status === 'pending'
})

function resendInvite() {
    form.value.new_user = true
    userStore().resendInvitation(props.user?.user_id, form.value).then(() => {
        inviteSent.value = true
        console.log('Sent')
    })
}

onMounted(() => {
    form.value.fill(props.user)
})

</script>