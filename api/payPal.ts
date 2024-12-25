import axios from "axios";
import { HTTPException } from 'hono/http-exception'
import { ObjectId } from "mongodb";
import { SUBSCRIPTION } from "../types";
const PayPalClientId = Bun.env.PAYPAL_CLIENT_ID!
const PayPalSecret = Bun.env.PAYPAL_SECRET!
const payPalBaseUrl = "https://api-m.sandbox.paypal.com"
const brand_name = "chapiterWahd"

const auth = Buffer.from(PayPalClientId + ":" + PayPalSecret).toString("base64")
let access_token: string

async function generateAccessToken() {
  const myHeaders = new Headers();
  myHeaders.append("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:131.0) Gecko/20100101 Firefox/131.0");
  myHeaders.append("Accept", "*/*");
  myHeaders.append("Accept-Language", "en-US,en;q=0.5");
  myHeaders.append("Accept-Encoding", "gzip, deflate, br, zstd");
  myHeaders.append("Referer", "https://www.goodreads.com/");
  myHeaders.append("content-type", "application/x-www-form-urlencoded");
  myHeaders.append("X-Api-Key", "da2-xpgsdydkbregjhpr6ejzqdhuwy");
  myHeaders.append("Origin", "https://www.goodreads.com");
  myHeaders.append("DNT", "1");
  myHeaders.append("Connection", "keep-alive");
  myHeaders.append("Sec-Fetch-Dest", "empty");
  myHeaders.append("Sec-Fetch-Mode", "cors");
  myHeaders.append("Sec-Fetch-Site", "cross-site");
  myHeaders.append("Sec-GPC", "1");
  myHeaders.append("Priority", "u=4");
  myHeaders.append("Authorization", `Basic ${auth}`);

  const urlencoded = new URLSearchParams();
  urlencoded.append("grant_type", "client_credentials");


  const access_token = await fetch("https://api-m.sandbox.paypal.com/v1/oauth2/token", {
    method: "POST",
    headers: myHeaders,
    body: urlencoded,
    redirect: "follow"
  })
    .then((response) => response.json())
    .then((result) => result.access_token)
    .catch((error) => console.error(error.response));
  console.log("🚀 ~ generateAccessToken ~ access_token:", access_token)
  return access_token

}

interface subscription {
  status: "APPROVAL_PENDING" | "APPROVED" | "ACTIVE" | "SUSPENDED" | "CANCELLED" | "EXPIRED"
  status_change_note?: string
  status_update_time?: string
  id: string
  next_billing_time: string
  plan_id: string
  custom_id: string
  plan_overridden?: boolean
  start_time: string
}

export default {
  async createSubscription({ plan_id, _id, email }: { plan_id: string, _id: string, email: string }): Promise<SUBSCRIPTION["storedData"]> {
    access_token ||= await generateAccessToken()
    console.log("🚀 ~ .post ~ access_token:", access_token)
    return await axios.post(`${payPalBaseUrl}/v1/billing/subscriptions`,
      {
        "plan_id": plan_id,
        "custom_id": _id,
        "shipping_amount": {
          "currency_code": "USD",
          "value": "0.00"
        },
        // "subscriber": {
        //   "name": { "given_name": "John", "surname": "Doe" },
        //   "email_address": email,
        // },
        "application_context": {
          brand_name,
          "locale": "en-US",
          "shipping_preference": "NO_SHIPPING",
          "user_action": "SUBSCRIBE_NOW",
          "payment_method": {
            "payer_selected": "PAYPAL",
            "payee_preferred": "IMMEDIATE_PAYMENT_REQUIRED"
          },
          "return_url": "http://localhost:5173/returnUrl",
          "cancel_url": "http://localhost:5173/cancelUrl"
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${access_token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          // 'PayPal-Request-Id': 'SUBSCRIPTION-21092019-001',
          'Prefer': 'return=representation'
        }
      })
      .then(response => {
        console.log('Subscription created successfully:', response.data);
        const data = response.data
        return {
          status: data.status as SUBSCRIPTION["storedData"]["status"],
          payPal_subscription_id: data.id as string,
          plan_id: data.plan_id as string,
          create_time: data.create_time as string,
          start_time: data.start_time,
          user_id: new ObjectId(data.custom_id as string),
          next_billing_time: null,

        }
      })
  },
  async subscriptionDetails(subscription_id: string): Promise<subscription> {
    access_token ||= await generateAccessToken()
    return await axios.get(`${payPalBaseUrl}/v1/billing/subscriptions/${subscription_id}`,
      {
        params: {
          // fields:
        },
        headers: {
          'Authorization': `Bearer ${access_token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          // 'PayPal-Request-Id': 'SUBSCRIPTION-21092019-001',
          'Prefer': 'return=representation'
        }
      },
    ).then(res => {
      const d = res.data
      console.log("🚀x ~ subscriptionDetails ~ res.data:", res.data)
      return {
        custom_id: d.start_time,
        next_billing_time: d.next_billing_time,
        id: d.id,
        status: d.status,
        plan_id: d.plan_id,
        start_time: d.start_time,
        // full_name: d.shipping_address.name.full_nameaccess_token
      }
    }).catch((err) => {
      console.log("🚀 ~ subscriptionDetails ~ err:", err)

      throw new HTTPException(500)
    })

  },
  async reviseSubscription(subscription_id: string, plan_id: string) {
    access_token ||= await generateAccessToken()
    return await axios.post(`${payPalBaseUrl}/v1/billing/subscriptions/${subscription_id}/revise`,

      {
        plan_id,
        "application_context": {

          "brand_name": "wahd",
          "shipping_preference": "NO_SHIPPING",
          "return_url": "https://example.com/returnUrl",
          "cancel_url": "https://example.com/cancelUrl"

        }

      },
      {
        headers: {
          'Authorization': `Bearer ${access_token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          // 'PayPal-Request-Id': 'SUBSCRIPTION-21092019-001',
          'Prefer': 'return=representation'
        }
      }
    ).then(e => e.data)
      .catch(err => err.response)

  }
}