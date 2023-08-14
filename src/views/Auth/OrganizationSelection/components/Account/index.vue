<template>
  <div class="border rounded drop-shadow-lg bg-white w-[4/12]">
    <div class="p-3 border-b text-base">
      <span class="text-gray-600">Registered organization for </span>
      <span class="text-primary"> {{ user.email }} </span>
    </div>
    <div
      :class="index < organizations.length - 1 ? 'border-bottom' : ''"
      v-for="(organization, index) in organizations"
      :key="organization.organization_id"
    >
      <Organization :organization="organization" :user="user" />
    </div>
  </div>
</template>
<script>
// relative components
import Organization from "./components/Organization";

export default {
  props: {
    user: {
      type: Object,
      required: true,
    },
  },
  computed: {
    organizations() {
      return this.user.organizations;
    },
  },
  components: {
    Organization,
  },
};
</script>
