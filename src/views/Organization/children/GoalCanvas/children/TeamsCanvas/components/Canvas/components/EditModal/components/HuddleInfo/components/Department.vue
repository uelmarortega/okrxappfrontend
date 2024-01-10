<template>
    <div class="space-y-2 w-full">
        <label for="department" class="text-sm leading-normal text-gray-700 font-bold">
            Department
        </label>
        <DepartmentSearchSelect id="department" ref="departmentSelect"
           @selected-item="form.department_id = $event.department_id" @clearItem="form.department_id = null" useSlot>
            <template v-slot:default="item">
                {{ item.name }}
            </template>
        </DepartmentSearchSelect>
    </div> 
</template>
<script setup lang="ts">
    //npm
    import { ref, watchEffect} from 'vue';
//components 
import DepartmentSearchSelect from '@/components/atomic-design/molecules/DepartmentSearchSelect.vue'

const props = defineProps({
    form:{
        type: Object,
        required: true
    }
})
const departmentSelect = ref<typeof DepartmentSearchSelect | null>(null)


watchEffect(() => {
  if (props.form.department) {
    departmentSelect.value?.select(props.form.department)
  }
})
</script>