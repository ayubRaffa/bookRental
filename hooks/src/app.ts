import { addDays, addMonths } from 'date-fns';
import { Hono } from 'hono'
import db from './mongodb/db';
import payPal from "../../api/payPal";
import { createVerify } from "crypto";
import crc32 = require('buffer-crc32');
import {
  HTTPException
} from 'hono/http-exception'
import { env } from 'bun';
import { logger } from "hono/logger"

const WEBHOOK_ID = env.WEBHOOK_ID


const app = new Hono()

app.use("*", logger())

app.use(async (c, next) => {
  try {
    await db.connectToGamesDB()

    await next()
    console.count("first")
  } catch (error) {
    return c.text('server error', 500);
  }

})

app.post("/payPalHooks", async (c) => {
  const headers = c.req.header()
  const payload = await c.req.text();

  const { resource, event_type } = JSON.parse(payload);

  await db.logs.store({ resource, event_type })



  await verifySignature(payload, headers);


  switch (event_type) {
    // case 'BILLING.SUBSCRIPTION.CANCELLED':
    //   await db.subscription.update({ payPal_subscription_id: resource.id, user_id: resource.custom_id, }).data({
    //     status: "CANCELLED",
    //     create_time: resource.create_time,
    //     payPal_subscription_id: resource.billing_agreement_id,
    //     cancel_time: new Date().toISOString(),
    //     start_time: resource.start_time,
    //     next_billing_time: null,
    //   })
    //   break;

    case 'PAYMENT.SALE.COMPLETED':
      const resutls = await payPal.subscription.Details(resource.billing_agreement_id)
      db.logs.store({ resutls })
      const { next_billing_time, start_time, id, status, custom_id, create_time, update_time } = resutls
      if (custom_id === "subscriptionPayment")
        await db.subscription.update({ payPal_subscription_id: resource.billing_agreement_id, }).data({
          status,
          //todo change to addMonth
          expiration_date: addDays(new Date(), 1).toISOString(),
          create_time,
          update_time,
          next_billing_time,
        });
      else {
        await db.logs.store({ custom_id })
      }
      break;
    default:
      console.log(`Unhandled event type: ${event_type}`);
      break;
  }

  // Return a response to acknowledge receipt of the webhook
  return c.json({ status: 'success' });
})

app.onError(async (error, c) => {
  // await db.logs.store(error)
  await db.logs.store(error)

  throw new HTTPException(500)

})

export default app





async function verifySignature(event: any, headers: any) {

  const transmissionId = headers['paypal-transmission-id']
  console.log("🚀 ~ verifySignature ~ transmissionId:", transmissionId)

  const timeStamp = headers['paypal-transmission-time']
  console.log("🚀 ~ verifySignature ~ timeStamp:", timeStamp)

  const crc = parseInt("0x" + crc32(event).toString('hex')); // hex crc32 of raw event data, parsed to decimal form
  console.log("🚀 ~ verifySignature ~ crc:", crc)



  const message = `${transmissionId}|${timeStamp}|${WEBHOOK_ID}|${crc}`

  console.log(`Original signed message ${message}`);



  const certPem = await downloadAndCache(headers['paypal-cert-url']);
  console.log("🚀 ~ verifySignature ~ certPem:", certPem)



  // Create buffer from base64-encoded signature

  const signatureBuffer = Buffer.from(headers['paypal-transmission-sig'], 'base64');
  console.log("🚀 ~ verifySignature ~ signatureBuffer:", signatureBuffer)



  // Create a verification object

  const verifier = createVerify('SHA256');
  console.log("🚀 ~ verifySignature ~ verifier:", verifier)



  // Add the original message to the verifier

  verifier.update(message);



  const isVerified = verifier.verify(certPem, signatureBuffer);
  console.log("🚀 ~ verifySignature ~ isVerified:", isVerified)
  if (!isVerified)
    throw Error("invalid signature ")

}
async function downloadAndCache(url: any, cacheKey?: any) {

  // if (!cacheKey) {

  //   cacheKey = url.replace(/\W+/g, '-')

  // }

  // const filePath = `${CACHE_DIR}/${cacheKey}`;



  // // Check if cached file exists

  // const cachedData = await fs.readFile(filePath, 'utf-8').catch(() => null);

  // if (cachedData) {

  //   return cachedData;

  // }



  // Download the file if not cached

  const response = await fetch(url);

  const data = await response.text()

  // await fs.writeFile(filePath, data);



  return data;

}