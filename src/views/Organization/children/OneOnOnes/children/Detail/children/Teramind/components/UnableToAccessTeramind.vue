<template>
  <div class="absolute-center text-center" id="unable-to-access-page">
    <div class="text-gray-400 mb-3">
      <Fa :icon="['fas', 'empty-set']" class="text-[50px]" />
    </div>
    <div>
      <div class="font-medium text-[20px]">No Terramind Connection</div>
      <div class="mb-3 text-[16px]">
        This user is not connected to terramind.
      </div>
    </div>
  </div>
</template>