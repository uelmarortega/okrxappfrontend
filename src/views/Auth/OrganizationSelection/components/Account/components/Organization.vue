<template>
  <button
    @click="setCurrentOrganization"
    class="flex w-full items-center cursor-pointer text-gray-800 p-4 hover:bg-gray-50 hover:text-primary dark:hover:bg-black-700"
  >
    <ImageContainer
      class="me-3 border rounded dark:border-gray-600"
      contain
      height="42px"
      width="42px"
      :src="organization.brand"
    />
    <div class="flex-1 text-left">
      <div class="text-sm font-semibold text-gray-900 dark:text-white">
        {{ organization.name }}
      </div>
      <div class="text-sm text-gray-500 dark:text-black-400" v-if="organization.active_organization_users_count">
        {{ organization.active_organization_users_count }} users
      </div>
    </div>
    <div class="ms-auto">
      <Fa :icon="['fal', 'fa-chevron-right']" class="d-block dark:text-black-400" />
    </div>
  </button>
</template>
<script>
// npm dependencies
import Cookies from 'js-cookie'
// common components
import ImageContainer from '@/components/atomic-design/molecules/ImageContainer.vue'
import { authStore } from '@/stores/auth'

export default {
  props: {
    organization: {
      type: Object,
      required: true
    },
    user: {
      type: Object,
      required: true
    }
  },
  components: {
    ImageContainer
  },
  methods: {
    setCurrentOrganization() {
      authStore().switchAccount(this.user.user_id)
      Cookies.remove('isSwitchingOrganization')
      this.$router.push({
        name: 'dashboard',
        params: { uuid: this.organization.uuid }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.organization {
  &:hover {
    background: rgb(248, 248, 248);
  }
}
</style>
