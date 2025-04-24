<template>
  <div class="border rounded dark:border-gray-600">
    <div class="flex p-2">
      <div>
        <Switch @change="handleChange" v-model="isChecked" />
      </div>
      <div>
        <div class="font-semibold dark:text-white">
          {{ permission.name }}
        </div>
        <div v-if="permission.description" class="text-gray-500 dark:text-black-400 text-sm">
          {{ permission.description }}
        </div>
      </div>
    </div>

    <div class="border-t p-2 bg-gray-50 dark:bg-black-600/50 dark:border-t-gray-600" v-if="permission.sub_permissions && isChecked || permission.expanded">
      <SubPermission class="mr-2 mb-2" v-for="(sub_permission, index) in permission.sub_permissions" :key="index" :permission="sub_permission" :form="form" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, watch, onUnmounted } from 'vue';

// common components
import Switch from '@/components/atomic-design/atoms/Switch.vue';

// relative components
import SubPermission from './components/SubPermission.vue';

const props = defineProps({
  permission: {
    type: Object as PropType<{
      name: string,
      description: string,
      permission: string,
      expanded?: boolean,
      sub_permissions?: any[],
    }>,
    required: true
  },
  form: {
    type: Form,
    required: true
  },
})

// state
const isChecked = ref(false)

// computed
const isCheckedInForm = computed(() => props.form.permissions.includes(props.permission.permission))

// methods
function handleChange() {
  if (!isChecked.value) {
    removePermission()
  } else {
    props.form.permissions.push(props.permission.permission)
  }
}
function removePermission() {
  props.form.permissions = props.form.permissions.filter((permission: string) => permission !== props.permission.permission)
}

onUnmounted(() => {
  removePermission()
})

watch(() => isCheckedInForm.value, () => {
  isChecked.value = isCheckedInForm.value
}, { immediate: true })
</script>