export function deepCopy(obj: Object) {
  let output = null;
  if (obj instanceof Object) {
    output = JSON.parse(JSON.stringify(obj));
  }
  return output;
}
