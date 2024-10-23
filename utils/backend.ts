export async function readLine(prompte: string) {
  console.log(prompte)
  const iterator = process.stdin.iterator()
  const line = (await iterator.next()).value.toString().trimEnd()
  process.stdin.destroy()
  return line
}

export function later(delay: number) {
  return new Promise(function (resolve) {
    setTimeout(resolve, delay);
  });
}