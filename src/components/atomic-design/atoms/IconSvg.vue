<template>
  <div>
    <slot></slot>
  </div>
</template>

<style lang="scss" scoped>
path {
  fill: white;
}

.muted {
  path {
    fill: #b9bbbc;
  }
}

.dark {
  path {
    fill: #1d1d1d;
  }
}

.gray-dark {
  path {
    fill: var(--gray-900);
  }
}

.warning {
  path {
    fill: var(--warning);
  }
}

.success {
  path {
    fill: var(--success);
  }
}

.primary {
  path {
    fill: var(--primary);
  }
}
</style>
