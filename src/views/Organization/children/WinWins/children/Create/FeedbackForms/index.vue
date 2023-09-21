<template>
  <div class="">
    <h6 class="font-normal text-gray-900">Feedback Forms</h6>
    <h6 class="font-normal text-gray-600 mb-4">Please assign the following forms, to be completed before the <span class="underline">Review Date</span></h6>
    <div class="space-y-4">
        <div class="py-2 flex items-center justify-between border border-gray-300 rounded-md">
            <div class="text-gray-700 px-4 py-2 w-full text-[.875rem] leading-normal border-r border-gray-400">
                Self Evaluation
            </div>
            <div class="px-4">
                <Fa :icon="['fal', 'eye']" class="fa-lg"/>
            </div>
        </div>
        <div class="py-2 flex items-center justify-between border border-gray-300 rounded-md">
            <div class="text-gray-700 px-4 py-2 w-full text-[.875rem] leading-normal border-r border-gray-400">
                Team Feedback
            </div>
            <div class="px-4">
                Icon
            </div>
        </div>
    </div>
  </div>
</template>
