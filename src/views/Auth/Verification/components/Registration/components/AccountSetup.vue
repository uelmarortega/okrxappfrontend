<template>
    <form class="px-10" @submit.prevent="submit">
        <div class="text-md font-normal mb-4 text-start px-5">Complete your account setup.</div>
        <div class="flex w-full">
            <div class="w-1/2 text-start px-5 mb-5">
                <label for="first_name" class="form-label">First Name</label>
                <FormInput
                    class="mt-1 w-full"
                    :form="form"
                    :field="'first_name'"
                    :readonly="true"
                    :addClass="'text-sm'"
                ></FormInput>
            </div>
            <div class="w-1/2 text-start px-5">
                <label for="last_name" class="form-label">Last Name</label>
                <FormInput
                    class="mt-1 w-full"
                    :form="form"
                    :field="'last_name'"
                    :readonly="true"
                ></FormInput>
            </div>
        </div>
        <div class="px-5 text-start mb-5">
            <label for="input-live" class="form-label">E-Mail Address</label>
            <FormInput
                class="mt-1 w-full"
                :form="form"
                :field="'email'"
                :readonly="true"
                :addClass="'text-indigo-300'"
            ></FormInput>
        </div>
        <div class="px-5 text-start mb-5">
            <label for="input-live" class="form-label">Password</label>
            <FormInput
                class="mt-1 w-full"
                :form="form"
                :field="'password'"
                :placeholder="'Enter your password'"
                :type="'password'"
            ></FormInput>
        </div>
        <div class="px-5 text-start mb-5">
            <label for="input-live" class="form-label">Confirm</label>
            <FormInput
                class="mt-1 w-full"
                :form="form"
                :field="'password_confirmation'"
                :placeholder="'Confirm your password'"
                :type="'password'"
            ></FormInput>
        </div>
        <div class="text-start px-5 flex items-center mb-5">
            <input class="form-check-input mr-2 rounded-[4px] h-[13px] w-[13px] dark:bg-black-600" type="checkbox" required name="remember" id="remember" v-model="remember">
            <label class="form-check-label" for="remember">Yes, I agree to <a href="#" class="text-indigo-500">Policy</a> and <a href="#" class="text-indigo-500">Terms of Use</a></label>
        </div>
        <div class="px-5">
            <Button type="submit" class="w-full h-9" :disabled="form.busy">
              <span class="text-[15px]" >Submit</span>
          </Button>
        </div>
    </form>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted } from 'vue';
import { Button } from 'flowbite-vue';
import { useRoute, useRouter } from 'vue-router';
//related component
import FormInput from './FormInput.vue';
//type
import type { User } from '@/types/User/User';

const props = defineProps({
  user: {
    type: Object as PropType<User>,
    required:true
  }
})

const emits = defineEmits(['sendError'])

const route = useRoute()
const remember = ref(false)
const router = useRouter()

const form = ref<Form>(
  new Form({
    first_name: '',
    last_name:'',
    email:'',
    password:'',
    password_confirmation:''
  })
)

function submit(){
    form.value.post(import.meta.env.VITE_BACKEND_URL+`/api/invitation/${route.params.user}/${route.params.organization}?expires=${route.query.expires}&signature=${route.query.signature}`)
        .then(() =>{
            router.push({ name: 'organization_selection' })
        }).catch((err:any) => {
            if(err.response.status == 400) {
                     emits('sendError')
                }
         
        })
}

onMounted(() => {
    form.value.fill(props.user.profile)
    form.value.email = props.user.email
})

</script>