<template>

  <div class="w-[50%]">
    <p class="mb-1 text-gray-600">Province / State</p>
    <FormDropdown :options="countryState" @change:input-value="filterStates" :display-name="'name'">
        <template #selected>
          <div class="flex" >
          <span>{{  defaultState }}</span>
        </div>
        </template>
        <template #required>
            <p
            class="
              mb-0
              text-gray-600
              font-semibold
              text-sm text-center
              px-3
              py-1
            "
          >
            Select a country first
          </p>
        </template>
        
      </FormDropdown>
      <p
      style="color: #ff4e66"
      class="mb-0 font-bold text-sm"
    >
      States required.
    </p>
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, onMounted} from 'vue';

//relative component
import FormInput from '../../../components/FormInput.vue'
import FormDropdown from '../../../components/FormDropdown'


import useMemberUtility from '@/composables/utils/useMemberUtility';

const defaultState = ref("--Please select state--")
const countryState = ref({})

const form = ref({
first_name:''
})

const field = ref('first_name')

const filterStates = (data) => {
    let _data = 'Philippines'
    let regex = new RegExp(data, "i");

    // Tests for a match.
    if(data != ''){
        countryState.value = countryState.value.filter((state) =>
        regex.test(state.name)
    );

    useMemberUtility().getStatesByCountry(_data).then(({data}) => {
    countryState.value = data.sort((a, b) =>
            a.name > b.name ? 1 : -1
            );
    })

    return countryState

    }

}

onMounted(() => {
  let _data = 'Philippines'
 useMemberUtility().getStatesByCountry(_data).then(({data}) => {
  countryState.value = data.sort((a, b) =>
            a.name > b.name ? 1 : -1
          );
 })
})

</script>