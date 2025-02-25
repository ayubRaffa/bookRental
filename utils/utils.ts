import axios from 'axios';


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


export function InputRegex(f?: 'email' | 'password' | 'text' | 'mongodb_Id') {
  // if (!text) return false
  let regex;
  switch (f) {
    case 'email':
      regex = /^\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/
      break;
    case 'password':
      regex = /^(?=.*[0-9].*[0-9])(?=.*[a-zA-Z].*[a-zA-Z]).{8,64}$/ // (?=.*[!@#$&+=,:*_-])(?=.*[A-Z].*[A-Z])
      break;
    case 'text':
      regex = /^[A-Za-z0-9\p{L}À-ú\s:\-~@='+-_,()&\u0621-\u064A]{2,400}$/u
      break;
    case 'mongodb_Id':
      regex = /^[0-9a-fA-F]{24}$/
      break;
    default:
      regex = /.{1,}/
  }
  return regex
}

export async function scrape(url: string) {
  // List of user agents to mimic real browsers
  const userAgents = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/90.0.4430.212 Safari/537.36",
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/88.0.4324.182 Safari/537.36",
    "Mozilla/5.0 (iPhone; CPU iPhone OS 14_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.1 Mobile/15E148 Safari/604.1"
  ];
  // Function to get a random user agent
  const getRandomUserAgent = () => {
    return userAgents[Math.floor(Math.random() * userAgents.length)];
  };

  // Function to introduce a random delay
  const randomDelay = (min: number, max: number) => {
    return new Promise((resolve) => setTimeout(resolve, Math.random() * (max - min) + min));
  };
  // Scraping function
  const scrapeWebsite = async (url: string) => {
    try {
      // Rotate user agent
      const userAgent = getRandomUserAgent();

      // Configure axios with headers and proxy (if using)
      const response = await axios.get(url, {
        headers: {
          "User-Agent": userAgent
        }
      });

      return response.data

    } catch (error) {
      console.error("Error while scraping:", error);
      throw error;
    }
  };


  await randomDelay(1000, 3000); // Add random delay before scraping
  let data = await scrapeWebsite(url);
  data = data.replaceAll(/\n/g, '')
  return data

}


export function generateRandomDigits(numberOFDigits: number) {
  const min = 10 ** (numberOFDigits - 1);
  const max = min * 10 - 1;

  // Generate a random number within the range [min, max]
  const g = Math.floor(Math.random() * (max - min + 1)) + min;
  return g.toString()
}

// export function addTime(milliseconds: number, newDate = new Date()): Date {
//   // Create a new Date object to avoid mutating the original one
//   // const newDate = new Date();

//   // Add 30 minutes (30 * 60 * 1000 milliseconds)
//   newDate.setTime(newDate.getTime() + milliseconds);

//   return newDate;
// }






// Usage


// const iterator = console[Symbol.asyncIterator]();
// const text = (await iterator.next()).value;
// console.log("🚀 ~ text:", text)

// await iterator.return?.();

// const alze = prompt("ksjhdfkds")
// console.log("🚀 ~ alze:", alze)
