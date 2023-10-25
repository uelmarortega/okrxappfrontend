<template>
  <div class="flex h-full flex-col">
    <div class="bg-white">
      <div class="panel-nav border-b flex px-2">
        <div class="flex">
          <RouterLink :to="{ name: 'huddle.index' }" class="nav-item block px-3">
            Huddles
          </RouterLink>
        </div>
        <!-- <div>
          <RouterLink :to="{ name: 'reporting.huddles' }" class="nav-item block px-3">
            Huddles
          </RouterLink>
        </div>
        <div>
          <RouterLink :to="{ name: 'reporting.one_on_ones' }" class="nav-item block px-3">
            1:1 Meetings
          </RouterLink>
        </div>
        <div>
          <RouterLink :to="{ name: 'reporting.win_win_agreements' }" class="nav-item block px-3">
            WIN:WIN Agreements
          </RouterLink>
        </div>
        <div>
          <RouterLink :to="{ name: 'reporting.login_reports' }" class="nav-item block px-3">
            Logins
          </RouterLink>
        </div> -->
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.panel-nav {
  .nav-item {
    color: inherit;
    padding-top: 16.5px;
    padding-bottom: 18px;

    &.router-link-active {
      border-bottom: 3px solid #1560f6;
      color: #1560f6;
    }
  }
}
</style>
