<template>
    <div flex>
        <div class="flex items-center p-4 rounded-sm border bg-gray-50 mb-3">
            <div class="mr-auto">
                <p class="mb-0 font-semibold text-dark">Account Status</p>
                <span class="text-gray-600">
                This team member is separated from the organization, but the account still exists in the Huddleboard App.
                </span>
            </div>
            <div class="ml-auto">
                   <!-- non-admin can only see this status -->
                    <div class="status" >
                        <button
                            class="text-center text-green-500 shadow-none text-md px-4 py-1 "       
                            v-permission="'Team Members.view-own'"
                            v-if="currentOrganizationUser && currentOrganizationUser.status === 'active'"
                            >
                            Active
                            </button>
                            <button
                           
                            class="text-center text-red-600 shadow-none text-md  px-4 py-1 "
                            v-permission="'Team Members.view-own'"
                            v-else
                            >
                            Deactivated
                            </button>
                               <!-- admin can only perform and see this action -->
                               
                            <button
                                class="text-center text-red-600 shadow-none text-sm  px-4 py-1 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white rounded cursor-pointer"
                                @click="deactivate"
                                v-permission="'Team Members.update-all '"
                                v-if="currentOrganizationUser && currentOrganizationUser.status === 'active'"
                            >
                                Deactivate
                            </button>
                            <button
                            class="text-center text-blue-600 shadow-none text-sm  px-4 py-1 border border-blue-500 text-blue-500  hover:bg-blue-500 hover:text-white rounded cursor-pointer"
                            @click="reactivate"
                                v-permission="'Team Members.update-all '"
                                v-else
                            >
                                Activate
                            </button>
                    </div>
            </div>
        </div> 

    
    </div>
</template>
<script setup lang='ts'>
//npm
import { computed} from 'vue';
import Swal from 'sweetalert2';

//store
import { authStore } from '@/stores/auth';
import { userStore } from '@/stores/user';

const props = defineProps({
  current_member: {
    type: Object,
    required: true
  },
})

const currentOrganizationUser = computed(() => {
    if(props.current_member?.organizations){
        return props.current_member?.organizations.find((i: any) => i.uuid == authStore().current_organization_uuid)
        
    }else{
        return props.current_member?.current_organization_user
    }

})

function deactivate() {
    Swal.fire({
        title: `Deactivate ${props.current_member.profile.first_name}'s account.`,
        text: "Are you sure about this?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: '#df4740',
        cancelButtonColor: '#e8e8e8',
        confirmButtonText: 'Confirm',
        cancelButtonText: "<p style='color:#555; font-weight: bold'> Cancel </p>",
        customClass: {
            actions: 'my-actions',
            cancelButton: 'order-1 right-gap',
            confirmButton: 'order-2',
        }
  }).then((result) => {
    if(result.isConfirmed){
        userStore().deactivateUser(props.current_member?.user_id) .then(() => {
              console.log("Account Deactivated successfully.")
            });
    }
  })
}

function reactivate() {
    Swal.fire({
        title: `Reactivate ${props.current_member.profile.first_name}'s account.`,
        text: "Are you sure about this?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: '#df4740',
        cancelButtonColor: '#e8e8e8',
        confirmButtonText: 'Confirm',
        cancelButtonText: "<p style='color:#555; font-weight: bold;'> Cancel </p>",
        customClass: {
            actions: 'my-actions',
            cancelButton: 'order-1 right-gap',
            confirmButton: 'order-2',
        }
  }).then((result) => {
    if(result.isConfirmed){
        userStore().reactivateUser(props.current_member?.user_id) .then(() => {
              console.log("Account Reactivated successfully.")
            });
    }
  })
}
</script>
<style>
.my-actions { margin-right: 25px; }
.order-1 { order: 1; }
.order-2 { order: 2; }
</style>
