export function deleteKey<T extends object>(
  obj: T,
  key: keyof T
): Omit<T, keyof T> {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { [key]: _, ...obj_ } = obj
  return obj_
}
