import { Hono } from "hono";
import { array } from "zod";
import db from "../mongo/db";
import { ObjectId } from "mongodb";
import p from '../../api/payPal'

// const crypto = require('crypto');
// const https = require('https');
// const fs = require('fs');

// async function verifyWebhookSignature(req) {
//   const certUrl = req.headers['paypal-cert-url'];
//   const signature = req.headers['paypal-transmission-sig'];
//   const transmissionId = req.headers['paypal-transmission-id'];
//   const transmissionTime = req.headers['paypal-transmission-time'];
//   const requestBody = req.body;  // Raw body of the request

//   // Step 1: Fetch the certificate from PayPal
//   const cert = await getPaypalCertificate(certUrl);

//   // Step 2: Create the string to sign
//   const body = JSON.stringify(requestBody);
//   const stringToSign = `transmission_id=${transmissionId}&transmission_time=${transmissionTime}&cert_url=${certUrl}&auth_algo=SHA256withRSA&transmission_sig=${signature}&body=${body}`;

//   // Step 3: Verify the signature using the certificate
//   const verify = crypto.createVerify('RSA-SHA256');
//   verify.update(stringToSign);
//   verify.end();

//   // Step 4: Check if the signature matches
//   const isValid = verify.verify(cert, signature, 'base64');

//   return isValid;
// }
export const payPal = new Hono()
  .post("/hooks", async (c) => {

    // Get the raw body of the request
    const payload = await c.req.text();

    // Parse the incoming JSON payload
    const { resource, event_type } = JSON.parse(payload);

    // Log the received event for debugging
    console.log('Received PayPal webhook event:', { resource, event_type });

    // Handle different webhook events based on the event_type
    switch (event_type) {
      // case 'BILLING.SUBSCRIPTION.CREATED':
      //   // Handle subscription creation event
      //   await db.subscription.update({ payPal_subscription_id: resource.id, user_id: resource.custom_id, }).data({
      //     status: "APPROVAL_PENDING",
      //     create_time: resource.create_time,
      //     payPal_subscription_id: resource.id,
      //     user_id: resource.custom_id,
      //     plan_id: resource.plan_id,
      //     start_time: null,
      //     next_billing_time: null,
      //   })
      //   break;
      case 'BILLING.SUBSCRIPTION.CANCELLED':
        // Handle subscription cancellation event
        await db.subscription.update({ payPal_subscription_id: resource.id, user_id: resource.custom_id, }).data({
          status: "CANCELLED",
          create_time: resource.create_time,
          payPal_subscription_id: resource.billing_agreement_id,
          user_id: new ObjectId(resource.custom_id as string),
          cancel_time: new Date().toISOString(),
          start_time: resource.start_time,
          next_billing_time: null,
        })
        break;

      case 'PAYMENT.SALE.COMPLETED':
        const { next_billing_time, start_time, id } = await p.subscriptionDetails(resource.billing_agreement_id)
        await db.subscription.update({ payPal_subscription_id: resource.billing_agreement_id, }).data({
          status: "ACTIVE",
          payPal_subscription_id: resource.billing_agreement_id,
          user_id: new ObjectId(resource.custom_id as string),
          start_time,
          next_billing_time,
        })
        break;
      default:
        console.log(`Unhandled event type: ${event_type}`);
        break;
    }

    // Return a response to acknowledge receipt of the webhook
    return c.json({ status: 'success' });
  })
// const { next_billing_time, start_time } = await p.subscriptionDetails("I-NEX4RU3NCFLA")
//
//
// console.log(await p.reviseSubscription('I-NEX4RU3NCFLA', "P-1FY97642RX4011125M5VVWOQ"))
