import type OkrxDisplayType from "@/enum/modules/okrx/OkrxDisplayType"
import { type Okrx } from "@/types/Okrx/Okrx"

type OkrxDisplay = {
  okrx_display_id: number,
  organization_id: number,
  okrx_id: number,
  okrx_displayable_id: number,
  okrx_displayable_type: string,
  owner_id?: number,

  is_children_visible: boolean,
  type: OkrxDisplayType,
  order: number,

  okrx?: Okrx,
  children?: OkrxDisplay[],
}

export type { OkrxDisplay }
