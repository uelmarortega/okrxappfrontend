<template>
  <div class="border rounded drop-shadow-lg bg-white w-[4/12] dark:bg-black-600 dark:border-gray-600">
    <div class="p-3 border-b text-base dark:border-b-gray-600">
      <span class="text-gray-600 dark:text-black-400">Registered organization for </span>
      <span class="text-primary dark:text-white"> {{ user.email }} </span>
    </div>
    <div
      :class="index < organizations.length - 1 ? 'border-b dark:border-b-gray-600' : ''"
      v-for="(organization, index) in organizations"
      :key="organization.organization_id"
    >
      <Organization :organization="organization" :user="user" />
    </div>
  </div>
</template>
<script>
// relative components
import Organization from './components/Organization'

export default {
  props: {
    user: {
      type: Object,
      required: true
    }
  },
  computed: {
    organizations() {
      return this.user.organizations
    }
  },
  components: {
    Organization
  }
}
</script>
