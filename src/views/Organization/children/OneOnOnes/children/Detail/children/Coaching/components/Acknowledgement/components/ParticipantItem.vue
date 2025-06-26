<template>
  <div>
    <div class="flex">
      <div class="mr-2">
        <Button class="py-[0.5rem]" :disabled="props.form.busy || !isCurrentUser || !session || oneOnOne.deleted_at"
          @click="handleAcknowledgement"
          :class="isAcknowledged && acknowledgedAt ? '!text-white !bg-success !hover:bg-green-600 !focus-ring-4' : 'border !text-gray-700 border-gray-500 bg-light hover:bg-gray-300 dark:!text-white dark:!bg-black-600 dark:focus:ring-0 dark:hover:!bg-primary dark:hover:!text-white'">
          <Fa class="mr-1" :icon="['fal', 'check']" v-if="isAcknowledged" />
          <Spinner color="purple" v-else-if="isCurrentUser && props.form.busy" class="mr-1 !inline" /> Acknowledge
        </Button>
      </div>

      <div class="flex">
        <div class="member" v-if="user">
          <UserAvatar :id="oneOnOneUser.one_on_one_user_id" class="rounded-full hover:ring-2 hover:ring-green-300"
            :size="32" :user="user" v-tippy="{
              content: `<span class='capitalize text-sm'>${user.profile?.full_name} </br>(${role}) </span>`,
              placement: 'top'
            }" />
        </div>

        <div class="ml-3" v-if="user">
          <div class="font-medium text-left dark:text-white">
            {{ user.profile?.full_name }}
          </div>
          <div class="text-slate-400 text-sm text-ellipsis overflow-hidden text-left dark:text-black-400">
            {{ user.profile?.role || 'Unassigned' }}
          </div>
        </div>
      </div>
    </div>
    <div v-if="isAcknowledged && acknowledgedAt" class="text-sm dark:text-black-400"> {{ acknowledgedAt }}</div>

    <SignatureModal ref="signature" @truly-signed="approve" />

  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, watch, onMounted } from 'vue'
import Swal from 'sweetalert2'
import { format, parseISO } from 'date-fns'
import { Button, Spinner } from 'flowbite-vue'

// types
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// store
import { userStore } from '@/stores/user'
import { authStore } from '@/stores/auth'

// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import SignatureModal from '@/components/atomic-design/organisms/Signature/index.vue'

// relative components
import { userSignatureStore } from '@/stores/user_signature/user_signature'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  oneOnOneUser: {
    type: Object as PropType<OneOnOneUser>,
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
  coachingLog: {
    type: Object
  },
  session: {
    type: Object
  },
})

const emits = defineEmits(['storeSession', 'updateSession'])
const signature: any = ref(null)

//computed

const isAcknowledged = computed(() => {
  if (props.role == 'Leader') {
    return props.coachingLog?.leader_acknowledged || false
  } else {
    return props.coachingLog?.member_acknowledged || false
  }
})

const user = computed(() => {
  const { role, coachingLog, oneOnOneUser } = props;
  const userId = isAcknowledged.value
    ? role === 'Leader'
      ? coachingLog?.leader_id
      : coachingLog?.member_id
    : oneOnOneUser?.user_id;

  return userStore().entries.find((i: any) => i.user_id === userId);
})

const isCurrentUser = computed(() => authStore().user_id == user.value?.user_id)
const acknowledgedAt = computed(() => {
  if (props.role == 'Leader') {
    if (props.coachingLog?.leader_acknowledged_at) {
      return `on ` + format(parseISO(props.coachingLog?.leader_acknowledged_at), 'd MMM y, h:mm a')
    }
  } else {
    if (props.coachingLog?.member_acknowledged_at) {
      return `on ` + format(parseISO(props.coachingLog?.member_acknowledged_at), 'd MMM y, h:mm a')
    }
  }
  return "Acknowledged, but date and time were not recorded."
})

function handleAcknowledgement() {
  if (isAcknowledged.value) {
    unacknowledge()
  } else {
    acknowledge()
  }
}

function acknowledge() {
  Swal.fire({
    title: `Acknowledge`,
    text: 'Are you sure to acknowledge this coaching?',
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
    text: 'Are you sure to unacknowledge this coaching?',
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
  if (!props.session) {
    emits('storeSession')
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
      emits('updateSession')
    }, 100)
  }
}

function setLeaderAcknowledged() {
  props.form.leader_acknowledged = !isAcknowledged.value
}

function setMemberAcknowledged() {
  props.form.member_acknowledged = !isAcknowledged.value
}

watch(() => isAcknowledged.value, () => {
  if (isAcknowledged.value) {
    // check if signature is loaded
    // fetch if not
    if (!userSignatureStore().entries.find(i => i.user_id === user.value?.user_id)) {
      userSignatureStore().get({
        params: {
          user_ids: [user.value?.user_id]
        }
      })
    }
  }
})

onMounted(async () => {
  //making sure we load user state from old participant in this 1:1
  const { role, coachingLog, oneOnOneUser } = props;
  const userId = isAcknowledged.value
    ? role === 'Leader'
      ? coachingLog?.leader_id
      : coachingLog?.member_id
    : oneOnOneUser?.user_id;

  await userStore().find(userId, {
    eager_loads: ['profile'],
  }, undefined, true)
})
</script>

<style lang="scss" scoped>
.member {
  position: relative;

  &:hover {
    z-index: 1;
  }
}
</style>
