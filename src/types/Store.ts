type Store = {
  get: ({ params, abort_controller }: { [x: string]: any }) => Promise<any>
  post: (form: any) => Promise<any>
  find: (id: string, { params } : { [x: string]: Object } ) => Promise<any>
}

export type { Store }
