<template>
    <div class="position-relative" role="group">
        <label class="mb-1 text-gray-600">Birthday</label>
            <div
              class="flex items-center row mx-n1"
              v-if="editBirthdate"
            >
              <div class="px-1">
                <FormSelect  :size="'sm'" :model-value="convertMonth(form.birth_month)" :options="useGenerateOptions().generateOptionOneDimention(moment.monthsShort())" :style="3" />
            
              </div>
              <div class="px-1">
                <FormSelect :size="'sm'" :model-value="form.birth_day" :options="useGenerateOptions().generateOptionOneDimention(useGenerateDates().generateDaysofMonth('2019', '02'))" :style="3"></FormSelect>
            
              </div>
              <div class="px-1">
                <FormSelect :size="'sm'"  :model-value="form.birth_year" :options="useGenerateOptions().generateOptionOneDimention(useGenerateDates().generateYearsFromCurrent('1950'))" :style="3"></FormSelect>
            
              </div>
              <Fa
                :icon="['fal', 'xmark']"
                class="ml-2 fa-lg point-this mt-1"
                @click="editBirthdate = false"
              />
            </div>
            <div v-else  @click="editBirthdate = true">
              <FormInput class="w-[250px] h-9 mt-2" :form="birthDate" :field="'birthDate'" :placeholder="'--Please select birthdate--'"/>
            </div>
    </div>
</template>
<script setup lang="ts">
//npm dependencies
import moment from 'moment';
import {type PropType, ref,  computed, onMounted} from 'vue';


//utility
import useGenerateOptions from '@/composables/utils/useGenererateOptions'
import useGenerateDates from '@/composables/utils/useGenereteDates';

//relative components
import FormInput from '../../../components/FormInput.vue';
import FormSelect from '../../../components/FormSelect.vue';

//type
import type { Profile } from '@/types/Profile/Profile'

const props = defineProps({
  profile:{
    type: Object as PropType<Profile>,
  }
})

const editBirthdate = ref(false)

const birthDate = computed(() => {
  return props.profile?.birth_month && props.profile.birth_day && props.profile.birth_year ? {birthDate: `${props.profile?.birth_month}/${props.profile?.birth_day}/${props.profile?.birth_year}`} : {birthDate : ''}
})

computed(() => {
  return moment(props.profile?.birth_month, 'MM').format('MMM')
})

const convertMonth = (value) => {
  return moment(value, 'MM').format('MMM')
}

const form = ref<Form>(new Form({
  birth_day: '',
  birth_month: '',
  birth_year:''
}))


onMounted(async () => {
    form.value.fill(props.profile)
})
</script>

