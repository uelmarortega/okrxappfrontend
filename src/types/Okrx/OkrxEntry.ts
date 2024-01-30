import type { Okrx } from "./Okrx"

type OkrxEntry = {
  okrx_entry_id: number
  okrx_id: number

  value: number
  date: string,

  okrx?: Okrx
}

export type { OkrxEntry }
