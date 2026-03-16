<template>
  <RouterView />
</template>
<script>
export default {
  middleware: ['auth', 'check-subscription', 'check-organization']
}
</script>
