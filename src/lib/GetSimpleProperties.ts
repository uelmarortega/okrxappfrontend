type SimpleTypes = boolean | number | string | null | undefined | symbol

export default function getSimpleProperties(
  objectToParse: object,
  include?: Array<string> | boolean | any
): { [key: string]: SimpleTypes } {
  const simpleProperties: { [key: string]: SimpleTypes } = {}

  for (const [key, value] of Object.entries(objectToParse)) {
    if (
      value === null ||
      value === undefined ||
      typeof value === 'boolean' ||
      typeof value === 'number' ||
      typeof value === 'string' ||
      typeof value === 'symbol' ||
      (typeof include !== 'boolean' ? include?.includes(key) : false)
    ) {
      simpleProperties[key] = value
    }
  }

  return simpleProperties
}
