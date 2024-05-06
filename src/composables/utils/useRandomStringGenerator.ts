export default function useRandomStringGenerator() {
  function createRandomString(num: number = 10) {
    return [...Array(num)].map(() => Math.random().toString(36)[2]).join('')
  }

  return {
    createRandomString
  }
}
