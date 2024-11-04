export async function readLine(prompte: string) {
  console.log(prompte)
  const iterator = process.stdin.iterator()
  const line = (await iterator.next()).value.toString().trimEnd()
  // process.stdin.destroy()
  return line
}

export function later(delay: number) {
  return new Promise(function (resolve) {
    setTimeout(resolve, delay);
  });
}


// const iterator = console[Symbol.asyncIterator]();
// const text = (await iterator.next()).value;
// console.log("🚀 ~ text:", text)

// await iterator.return?.();

// const alze = prompt("ksjhdfkds")
// console.log("🚀 ~ alze:", alze)
