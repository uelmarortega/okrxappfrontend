<template>
  <Modal ref="modal">
    <div class="w-[1100px] bg-white rounded">
      <div class="flex items-center border-b px-6 py-4">
        <p class="font-bold text-gray-900">Edit Template</p>
        <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" @click="hide" />
      </div>
      <div class="flex">
        <div class="grow flex flex-col">
          <div class="grow p-4">
            <div class="mb-3">
              <div class="text-gray-500 mb-1">
                Name
              </div>
              <FormInput inputClass="+text-sm" :form="form" field="name" placeholder="Name of your template" />
            </div>
            <div class="mb-3">
              <div class="text-gray-500 mb-1">
                Description
              </div>
              <FormTextarea inputClass="+text-sm" :form="form" field="description" placeholder="Description" />
            </div>
          </div>
          <div class="border-t flex p-3">
            <div class="ml-auto">
              <Button>
                Save
              </Button>
            </div>
          </div>
        </div>
        <div class="bg-gray-100 w-[400px]">
          <div class="min-h-[500px] relative">
            <PerfectScrollbar class="p-3 !absolute w-full h-full">
              <div class="flex mb-3">
                <div class="text-gray-600">
                  Feedback Forms
                </div>
                <div class="ml-auto">
                  <!--  -->
                </div>
              </div>
              <Forms :tsdFeedback="tsdFeedback" />
            </PerfectScrollbar>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue';

</script>