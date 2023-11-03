type Store = {
  get: ({ params, abort_controller }: { [x: string]: any }) => Promise<any>
  post: (form: any) => Promise<any>
}

export type { Store }
