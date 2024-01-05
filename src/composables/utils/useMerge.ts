export default function useMerge() {
  const mergeEntries = (entries1: any[], entries2: any[], identifier: string) => {
    const result: any[] = entries1

    entries2.map((entry: { [x: string]: any }) => {
      let match_found = false

       entries1.map((i: { [x: string]: any }) => {
        if (i[identifier] == entry[identifier]) {
          match_found = true
          return {
            ...i,
            ...entry
          }
        }
        return i
      })
      
      if (!match_found) {   
      
        result.push(entry)
      
      }
    })

    return result
  }

  const mergeEntriesFromWebsocket = (entries1: any[], entries2: any[], identifier: string) => {
    const result: any[] = entries1

    entries2.map((entry: { [x: string]: any }) => {
      let match_found = false

       entries1.map((i: { [x: string]: any }) => {
        if (i[identifier] == entry[identifier]) {
          match_found = true
          return {
            ...i,
            ...entry
          }
        }
        return i
      })
      
      if (!match_found) {   
      
        result.unshift(entry)
      
      }
    })

    return result
  }

  return {
    mergeEntries,
    mergeEntriesFromWebsocket
  }
}
