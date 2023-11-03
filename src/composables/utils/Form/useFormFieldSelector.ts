// npm dependencies
import { type FormField } from '@/types/Form/FormField'
import { computed, ref } from 'vue'

export default function useFormFieldSelector(crud: any) {
  const currentFormFieldId = ref()

  // functions
  function setCurrentFormFieldId(form_field_id: number| null) {
    currentFormFieldId.value = form_field_id
  }

  return {
    currentFormFieldId,
    setCurrentFormFieldId,
  }
}
