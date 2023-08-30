<template>
  <div>
    <slot></slot>
  </div>
</template>

<style lang="scss" scoped>
path,
circle {
  fill: white;
}

.muted {
  path,
  circle {
    fill: #b9bbbc;
  }
}

.dark {
  path,
  circle {
    fill: #1d1d1d;
  }
}

.gray-dark {
  path,
  circle {
    fill: var(--gray-900);
  }
}

.warning {
  path,
  circle {
    fill: var(--warning);
  }
}

.success {
  path,
  circle {
    fill: var(--success);
  }
}

.primary {
  path,
  circle {
    fill: var(--primary);
  }
}
</style>
