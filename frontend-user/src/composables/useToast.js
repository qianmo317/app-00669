import { ref } from "vue";

const toastState = ref({
  show: false,
  message: "",
  type: "info",
});

export function useToast() {
  const showToast = (message, type = "info") => {
    toastState.value = { show: true, message, type };
  };

  const hideToast = () => {
    toastState.value.show = false;
  };

  const success = (message) => showToast(message, "success");
  const error = (message) => showToast(message, "error");
  const info = (message) => showToast(message, "info");

  return {
    toastState,
    showToast,
    hideToast,
    success,
    error,
    info,
  };
}
