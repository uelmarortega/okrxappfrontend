<template>
  <div>
    <div class="md:flex items-center border rounded p-3"
      :class="!isAcknowledged ? 'border-gray-300 dark:border-gray-600' : 'border-blue-600 dark:border-white'">
      <div class="flex items-center ">
        <div class="member" v-if="user">
          <UserAvatar :id="user.user_id" class="rounded-full hover:ring-2 hover:ring-green-300" :size="32" :user="user"
            v-tippy="{
        content: `<span class='capitalize text-sm'>${user.profile?.full_name} </br>(${role}) </span>`,
        placement: 'top'
      }" />
        </div>
        <div class="ml-3" v-if="user">
          <div
            class="font-medium text-left text-ellipsis overflow-hidden whitespace-nowrap w-[200px] smMinMax:w-[150px] lg:w-[200px] dark:text-white"
            :class="{ 'user-data': route.name === 'win_win_report.export_preview' }"
            v-tippy="`${user.profile?.full_name}`">
            {{ user.profile?.full_name }}
          </div>
          <div
            class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left whitespace-nowrap smMinMax:w-[150px] lg:w-[200px] dark:text-black-400"
            :class="{ 'user-data': route.name === 'win_win_report.export_preview' }" v-tippy="`${user.profile?.role}`">
            {{ user.profile?.role || 'Unassigned' }}
          </div>
        </div>
      </div>

      <div class="ml-auto !w-full flex">
        <Button type="button" :disabled="props.form.busy || !isCurrentUser || !winWinReport"
          @click="handleAcknowledgement" v-if="!isAcknowledged" class="ml-auto smMinMax:w-full smMinMax:mt-1">
          <Spinner color="purple" v-if="isCurrentUser && props.form.busy" class="mr-1 !inline" />
          <Fa class="mr-1" :icon="['fal', 'check']" v-else />
          Acknowledge
        </Button>

        <div v-else class="ml-auto smMinMax:mt-1 w-full">
          <div v-if="isSignatureLoading" class="flex items-center justify-center">
            <Spinner color="purple" size="6" />
          </div>
          <div v-else-if="!finalUserSignature && isAcknowledged" @click="handleAcknowledgement">
            <div class="signature-format-image border flex justify-center items-center"
              v-tippy="'Acknowledged, but the signature is broken or deleted. Please re-upload'">
              <Fa class="text-lg text-danger" :icon="['fas', 'signature-slash']" />
              <span class="ml-2 text-gray-500">Signature is broken</span>
            </div>
          </div>
          <div @click="handleAcknowledgement" v-else>
            <div v-if="!isUpdateLoading">
              <img :src="finalUserSignature?.signature" class="signature-format-image border dark:border-gray-600" />
            </div>
            <div v-else class="flex items-center justify-center">
              <Spinner color="purple" size="6" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="text-base font-medium text-right mt-2 dark:text-black-400" v-if="isAcknowledged && acknowledgedAt">
      Signed, {{ acknowledgedAt }}
    </div>

    <SignatureModal ref="signature" @truly-signed="approve" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, watch } from 'vue'
import { useRoute } from 'vue-router';
import Swal from 'sweetalert2'
import { format, parseISO } from 'date-fns'
import { Button, Spinner } from 'flowbite-vue'

// stores
import { authStore } from '@/stores/auth'
import { userSignatureStore } from '@/stores/user_signature/user_signature'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';
import type { User } from '@/types/User/User';
import type { Acknowledgement } from '@/types/Acknowledgement/Acknowledgement'

// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import SignatureModal from '@/components/atomic-design/organisms/Signature/index.vue'



const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  user: {
    type: Object as PropType<User>,
    required: true
  },
  role: {
    type: String,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
  acknowledged: {
    type: Array as PropType<Acknowledgement[]>,
  },
})

const emits = defineEmits(['storeAcknowledgement', 'updateAcknowledgement'])
const route = useRoute()
const isSignatureLoading = computed(() => userSignatureStore().isLoading)
const isUpdateLoading = ref(false)
const signature: any = ref(null)
const isCurrentUser = computed(() => authStore().user_id == props.user.user_id)


const isAcknowledged = computed(() => {
  // Find the acknowledgment entry for the current user
  const userAcknowledgment = props.acknowledged?.find((entry: any) => entry.user_id === props.user?.user_id);

  if (!userAcknowledgment) {
    return false;
  }

  // Check acknowledgment status based on role
  if (props.role === 'Leader') {
    return userAcknowledgment.acknowledged || false;
  } else {
    return userAcknowledgment.acknowledged || false;
  }
});

const acknowledgedAt = computed(() => {
  const userAcknowledgment = props.acknowledged?.find((entry: any) => entry.user_id === props.user?.user_id);

  if (userAcknowledgment?.acknowledged) {
    return `on ${format(parseISO(userAcknowledgment.updated_at), 'd MMM y, h:mm a')}`;
  }

  return;
});


const userSignature = computed(() => {
  // @ts-ignore
  return userSignatureStore().entries.find((i) => i.user_id == props.user?.user_id)
});

const userSignatureData = ref(null);

const finalUserSignature = computed(() => {
  return userSignatureData.value || userSignature.value;
});

function handleAcknowledgement() {
  if (isCurrentUser.value) {
    if (isAcknowledged.value) {
      unacknowledge()
    } else {
      acknowledge()
    }
  }
}

function acknowledge() {
  Swal.fire({
    title: `Acknowledge`,
    text: 'Are you sure to acknowledge this win:win?',
    icon: 'info',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {

      //show signature modal
      signature.value.show()
      Swal.close()
    }
  })
}

function unacknowledge() {
  Swal.fire({
    title: `Unacknowledge`,
    text: 'Are you sure to unacknowledge this win:win?',
    icon: 'info',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {

      approve()
      Swal.close()
    }
  })
}


function approve() {
  if (!props.winWinReport) {
    emits('storeAcknowledgement') // now it will be to whoever table 
  } else {
    setTimeout(() => {
      switch (props.role) {
        case 'Leader':
          setLeaderAcknowledged()
          break
        case 'Member':
          setMemberAcknowledged()
          break
      }
      emits('updateAcknowledgement') // now it will be to whoever table 
    }, 100)
  }
}

function setLeaderAcknowledged() {
  props.form.acknowledged = !isAcknowledged.value
}

function setMemberAcknowledged() {
  props.form.acknowledged = !isAcknowledged.value
}

watch(
  () => isAcknowledged.value,
  (newValue) => {
    if (newValue) {
      isUpdateLoading.value = true
      userSignatureStore().get({
        params: {
          user_ids: [props.user?.user_id]
        }
      }).then((data) => {
        userSignatureData.value = data.data[0];
        isUpdateLoading.value = false
      });
    }
  },
  { deep: true }
);

</script>

<style lang="scss" scoped>
.member {
  position: relative;

  &:hover {
    z-index: 1;
  }
}

.signature-format-image {
  width: 100%;
  height: 38px;
}

.user-data {
  height: 24px
}
</style>