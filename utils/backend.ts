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
export function decodeHtmlNumeric(str: string) {
  if (!(/&#([0-9]{1,7});/).test(str || '')) return str
  return str.replace(/&#([0-9]{1,7});/g, (g, m1) => String.fromCharCode(parseInt(m1, 10))).replace(/&#[xX]([0-9a-fA-F]{1,6});/g, (g, m1) => String.fromCharCode(parseInt(m1, 16)));
}


// const iterator = console[Symbol.asyncIterator]();
// const text = (await iterator.next()).value;
// console.log("🚀 ~ text:", text)

// await iterator.return?.();

// const alze = prompt("ksjhdfkds")
// console.log("🚀 ~ alze:", alze)
