<template>
  <RouterView />
</template>
<script>
export default {
  middleware: ['auth', 'check-organization']
}
</script>
