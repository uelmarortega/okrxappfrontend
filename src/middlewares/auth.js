import { authStore } from "@/stores/auth";

export default (to, from, next) => {
  const auth_store = authStore();
  if (!auth_store.check) {
    next({ name: "login", replace: true });
  } else {
    next();
  }
};
