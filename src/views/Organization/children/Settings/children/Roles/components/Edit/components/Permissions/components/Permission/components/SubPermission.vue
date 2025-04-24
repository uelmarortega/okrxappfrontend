<template>
  <div class="flex items-start dark:bg-black-600">
    <div class="flex border rounded p-2 bg-white dark:bg-black-600 dark:border-gray-600">
      <div>
        <Switch @change="handleChange" v-model="isChecked" />
      </div>
      <div>
        <div class="font-semibold dark:text-white">
          {{ permission.name }}
        </div>
        <div v-if="permission.description" class="text-gray-500 text-sm dark:text-black-400">
          {{ permission.description }}
        </div>
      </div>
    </div>

    <div class="ml-2" v-if="permission.sub_permissions && isChecked">
      <SubPermission class="mr-2" v-for="(sub_permission, index) in permission.sub_permissions" :key="index" :permission="sub_permission" :form="form" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, watch, onUnmounted } from 'vue';

// common components
import Switch from '@/components/atomic-design/atoms/Switch.vue';

const props = defineProps({
  permission: {
    type: Object as PropType<{
      name: string,
      description: string,
      permission: string,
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