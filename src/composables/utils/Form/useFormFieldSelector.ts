// npm dependencies
import { ref } from 'vue'

export default function useFormFieldSelector() {
  const currentFormFieldId = ref()

  // functions
  function setCurrentFormFieldId(form_field_id: number | null) {
    currentFormFieldId.value = form_field_id
  }

  return {
    currentFormFieldId,
    setCurrentFormFieldId
  }
}
